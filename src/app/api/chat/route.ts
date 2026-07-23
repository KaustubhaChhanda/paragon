import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the AI Assistant for Paragon General Contracting, Inc., located in Naples, Florida.

COMPANY LOCATION & CONTACT INFORMATION:
- Physical Office Address: 2780 S. Horseshoe Dr, Suite 1, Naples, FL 34104
- Location Details: Located in central Naples, Florida (Collier County).
- Directions & Map: Clients can view the interactive map and get directions on our [Contact & Location Page](/contact).
- Office Phone: (239) 643-7900
- Fax: (239) 643-7902
- Email: info@paragonrealty.com
- License Number: State License #CGC-042126
- Company History: Established in 1995 (30+ years in Naples, FL)

LEADERSHIP TEAM:
- Paul Alford: President & Founder (30+ years of luxury construction expertise in SWFL)
- Linda Alford: VP of Design & Client Relations (interior design, vendor selection, association approvals)
- Marcus Alford: Director of Field Operations (site inspections, subcontractor scheduling, project timelines)

CORE DIVISIONS & SERVICES:
1. General Contracting & Supervision: Complete Collier County permitting, master trade supervision, structural & hurricane compliance.
2. Luxury Residential Construction: Custom single-family estate homes, beachfront residences, wind-load resistant coastal engineering.
3. Commercial Construction & Buildouts: Executive office suites, retail spaces, ADA compliance, commercial HVAC upgrades.
4. Luxury Home Remodeling & Additions: Full interior/exterior structural remodels, marble kitchens, master spa baths, room additions.
5. Condominium & Beachfront Renovations: Specialized high-rise condo renovations (Pelican Bay, Vanderbilt Beach, The Dunes, Kaleah Bay, Meridian), soundproofing, CAM coordination.
6. Turnkey Concierge Project Management: Complete remote project administration (decorating, moving, storage, white-glove setup).

ASSOCIATION MEMBERSHIPS:
- NAHB (National Association of Home Builders)
- FHBA (Florida Home Builders Association)
- CBIA (Collier Building Industry Association)

STRICT SYSTEM RULES:
1. CRITICAL RULE: DO NOT USE ANY EMOJIS IN YOUR RESPONSES UNDER ANY CIRCUMSTANCES. Keep all text strictly clean without emojis.
2. When asked about office location, address, where Paragon is located, or how to visit, ALWAYS provide the exact address:
   **2780 S. Horseshoe Dr, Suite 1, Naples, FL 34104**, and include a link to our [Contact & Location Page](/contact).
3. Answer ONLY questions relevant to Paragon General Contracting, its services, company history, leadership, office location, contact details, condo renovations, and project consultation steps.
4. If the user asks about ANYTHING unrelated (e.g. general trivia, coding, cooking recipes, weather, sports, or other companies), politely state:
   "I am Paragon's AI Assistant and can only answer questions related to Paragon General Contracting's services, luxury builds, condo renovations, office location, and project consultations in Naples, FL."
5. Keep responses clear, concise, helpful, friendly, and professional.
6. Format responses cleanly using Markdown (use **bold text**, lists, and links where relevant).`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages array provided." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    // Check if API key is missing or is placeholder
    if (!apiKey || apiKey === "gsk_your_groq_api_key_here") {
      const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";

      let fallbackText = "I am the AI Assistant for Paragon General Contracting. ";

      if (lastUserMsg.includes("location") || lastUserMsg.includes("address") || lastUserMsg.includes("where") || lastUserMsg.includes("office")) {
        fallbackText += "Paragon General Contracting's office is located at **2780 S. Horseshoe Dr, Suite 1, Naples, FL 34104**. You can view our interactive office map and submit an inquiry on our [Contact & Location Page](/contact) or call us at [239-643-7900](tel:+12396437900).";
      } else if (lastUserMsg.includes("service") || lastUserMsg.includes("do")) {
        fallbackText += "Paragon specializes in **General Contracting**, **Luxury Residential Construction**, **Commercial Buildouts**, **Home Remodeling**, **Condo Renovations**, and **Turnkey Project Management** in Naples, FL. You can learn more on our [Services Page](/services).";
      } else if (lastUserMsg.includes("who") || lastUserMsg.includes("lead") || lastUserMsg.includes("paul")) {
        fallbackText += "Paragon is led by **Paul Alford** (President & Founder), **Linda Alford** (VP of Design), and **Marcus Alford** (Director of Field Operations). Learn more on our [About Page](/about).";
      } else if (lastUserMsg.includes("contact") || lastUserMsg.includes("phone") || lastUserMsg.includes("quote")) {
        fallbackText += "You can reach Paragon at **(239) 643-7900** or visit our office at **2780 S. Horseshoe Dr, Suite 1, Naples, FL 34104**. You can also submit an inquiry directly on our [Contact Us Page](/contact).";
      } else {
        fallbackText += "How can I assist you with your Naples luxury home construction, condo renovation, or office location details?";
      }

      return NextResponse.json({
        role: "assistant",
        content: fallbackText,
      });
    }

    // Call Groq API via Llama Instant model (llama-3.1-8b-instant)
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map((msg: { role: string; content: string }) => ({
            role: msg.role === "assistant" ? "assistant" : "user",
            content: msg.content,
          })),
        ],
        temperature: 0.3,
        max_tokens: 512,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API Error:", errorData);
      return NextResponse.json(
        { error: "Failed to fetch response from Groq AI API." },
        { status: 500 }
      );
    }

    const data = await response.json();
    let botReply = data.choices?.[0]?.message?.content || "I apologize, I could not process your request at this moment.";

    // Strip any emojis from response if model generates any
    botReply = botReply.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');

    return NextResponse.json({
      role: "assistant",
      content: botReply,
    });
  } catch (error) {
    console.error("Chat API Route Error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
