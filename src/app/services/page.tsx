"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function Services() {
  const servicesList = [
    {
      id: "contracting",
      number: "01",
      title: "General Contracting & Construction Supervision",
      subtitle: "Master Contracting & On-Site Quality Control",
      description: "Paragon General Contracting, Inc. acts as the master general contractor for luxury home projects, commercial property construction, and major structural overhauls in Naples, FL. We manage permitting, architectural compliance, subcontractor procurement, and daily site inspections to ensure structural perfection.",
      features: [
        "Complete Collier County permitting and municipal compliance management",
        "Licensed subcontractor vetting and master trade supervision",
        "Comprehensive scheduling, cost accounting, and site safety management",
        "Environmental and hurricane-resistant structural compliance",
      ],
      image: "/images/projects/pine-ridge-estates-home2.jpg",
    },
    {
      id: "residential",
      number: "02",
      title: "Luxury Residential Construction",
      subtitle: "Bespoke Single-Family Estates & Beachfront Homes",
      description: "We construct custom luxury single-family homes designed for Florida's coastal climate. From foundational piling to custom millwork, every detail is engineered to withstand hurricane winds while expressing sophisticated architecture.",
      features: [
        "Custom estate home construction and site excavation",
        "Coastal wind-load resistant engineering and impact structural assemblies",
        "Architectural ceiling details, master suites, and outdoor lanai living spaces",
        "Private pool decks, outdoor kitchens, and custom garage extensions",
      ],
      image: "/images/projects/port-royal-gordon-drive-home2.jpg",
    },
    {
      id: "commercial",
      number: "03",
      title: "Commercial Construction & Buildouts",
      subtitle: "Corporate Offices, Retail & Professional Developments",
      description: "We deliver commercial contracting services for business owners, corporate real estate developers, and retail managers in Southwest Florida. We balance functional workflow with high-end aesthetic finishes.",
      features: [
        "Interior commercial office buildouts and executive suites",
        "Retail storefront renovations and boutique hospitality spaces",
        "ADA compliance modifications, commercial HVAC, and structural upgrades",
        "On-schedule project delivery minimizing business downtime",
      ],
      image: "/images/projects/DSC4939-copy.jpg",
    },
    {
      id: "remodeling",
      number: "04",
      title: "Luxury Home Remodeling & Additions",
      subtitle: "Transformative Expansions & Architectural Updates",
      description: "Transform your existing property into a modern estate with full-home remodeling, expansive kitchen rebuilds, luxury spa bathrooms, and room additions that integrate seamlessly with your original architecture.",
      features: [
        "Full interior and exterior structural remodeling",
        "Custom kitchen cabinetry, island extensions, and marble countertops",
        "Master bathroom spa transformations and custom walk-in showers",
        "Second-story additions, guest casitas, and floorplan reconfigurations",
      ],
      image: "/images/projects/Morley-Living-Room-2-copy-1.jpg",
    },
    {
      id: "renovations",
      number: "05",
      title: "Condominium & Beachfront Renovations",
      subtitle: "High-Rise Renovations with Complete Association Approval",
      description: "Navigating condo board rules, elevator logistics, soundproofing standards, and limited working hours requires specialized experience. Paragon is Naples' recognized expert in high-rise beachfront condo renovations.",
      features: [
        "Full condo interior gutting and modern open-concept floorplan redesigns",
        "Acoustical underlayment and tile soundproofing compliance",
        "Balcony sliding glass door impact updates and oceanfront tile work",
        "CAM (Community Association Manager) coordination and strict clean-site protocols",
      ],
      image: "/images/projects/vanderbilt-beach-the-dunes-condo-b1.jpg",
    },
    {
      id: "management",
      number: "06",
      title: "Turnkey Project Management",
      subtitle: "End-to-End Coordination & Concierge Service",
      description: "For out-of-state homeowners or busy investors, we offer total concierge project management. From handling architectural drawings to coordinating furniture delivery and white-glove setup, we manage every detail while you are away.",
      features: [
        "Remote project updates with digital photos and progress tracking",
        "Design, decorating, moving, and secure storage coordination",
        "Vendor management for custom lighting, smart home tech, and AV systems",
        "White-glove turn-key completion ready for immediate move-in",
      ],
      image: "/images/projects/LionsGate-003-copy.jpg",
    },
  ];

  return (
    <div className="overflow-hidden bg-white text-slate-900">
      {/* Hero Header with top clearance for fixed header */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-28 bg-[#0D1117] text-white flex items-center justify-center border-b border-slate-800">
        <div className="absolute inset-0">
          <Image
            src="/images/projects/Morley-Dining-Kitchen-2-copy.jpg"
            alt="Paragon General Contracting Services"
            fill
            priority
            className="object-cover opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/60 to-[#0D1117]/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 pt-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white bg-white/10 px-4 py-1.5 rounded-full border border-white/20 inline-block backdrop-blur-md">
            Our Construction Capabilities
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            General Contracting & Construction Services
          </h1>
          <p className="text-slate-300 text-sm md:text-base font-light tracking-wide max-w-xl mx-auto">
            Explore our 6 core divisions serving Naples, Marco Island, and Southwest Florida with uncompromising quality.
          </p>
        </div>
      </section>

      {/* Services Detail Sections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {servicesList.map((service, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 border-b border-slate-200 pb-20 last:border-0 last:pb-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  {/* Content Column */}
                  <AnimatedSection
                    direction={isEven ? "right" : "left"}
                    className={`lg:col-span-7 space-y-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-4xl font-extrabold text-[#0D1117]">
                        {service.number}
                      </span>
                      <div className="h-4 w-[1px] bg-slate-300" />
                      <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">
                        {service.subtitle}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#0D1117]">
                      {service.title}
                    </h2>

                    <p className="text-slate-700 text-sm md:text-base font-light leading-relaxed">
                      {service.description}
                    </p>

                    <div className="pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#0D1117] mb-4">
                        Key Capabilities & Deliverables:
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm text-slate-700 font-light">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#0D1117] flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D1117] hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md cursor-pointer"
                      >
                        <span>Discuss This Service</span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </Link>
                    </div>
                  </AnimatedSection>

                  {/* Image Column */}
                  <AnimatedSection
                    direction={isEven ? "left" : "right"}
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative h-[380px] md:h-[440px] rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  </AnimatedSection>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pre-Footer CTA Block */}
      <section className="py-20 bg-slate-100 text-slate-900 text-center border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#0D1117] bg-white px-4 py-1.5 rounded-full border border-slate-200 inline-block shadow-sm">
            Start Your Build
          </span>
          <h3 className="font-serif text-3xl md:text-4xl font-extrabold text-[#0D1117]">
            Have a Specific Project in Mind?
          </h3>
          <p className="text-slate-600 font-light text-sm max-w-md mx-auto leading-relaxed">
            Whether you are building a custom estate, remodeling a high-rise balcony, or expanding a commercial facility, our team is ready to assist.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0D1117] hover:bg-slate-800 text-white font-bold tracking-wider text-xs uppercase rounded-xl transition-colors duration-300 shadow-xl cursor-pointer"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
