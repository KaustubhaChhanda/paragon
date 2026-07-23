"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

interface ContactFormProps {
  darkTheme?: boolean;
}

export default function ContactForm({ darkTheme = false }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
    securityAnswer: "",
    consent: false,
  });

  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setStatus({
        type: "error",
        message: "Please fill out all required fields.",
      });
      return;
    }

    if (formData.securityAnswer.trim() !== "14") {
      setStatus({
        type: "error",
        message: "Incorrect verification answer. What is 10 added to 4? It is 14.",
      });
      return;
    }

    if (!formData.consent) {
      setStatus({
        type: "error",
        message: "You must consent to Paragon General Contracting collecting your details.",
      });
      return;
    }

    setStatus({ type: "submitting", message: "Sending your message..." });

    // Mock API call
    setTimeout(() => {
      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully. We will get back to you shortly.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        interest: "",
        message: "",
        securityAnswer: "",
        consent: false,
      });
    }, 1500);
  };

  const labelClass = darkTheme
    ? "text-slate-300 text-xs font-semibold"
    : "text-slate-700 text-xs font-semibold";
  const inputClass = `w-full px-3.5 py-2.5 text-xs rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
    darkTheme
      ? "bg-slate-900 border-slate-800 text-white placeholder-slate-500 focus:ring-white focus:border-white"
      : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-[#0D1117] focus:border-[#0D1117]"
  }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status.type === "success" && (
        <div className="flex items-start gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 text-xs">
          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p>{status.message}</p>
        </div>
      )}

      {status.type === "error" && (
        <div className="flex items-start gap-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 text-xs">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p>{status.message}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className={labelClass}>
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="johndoe@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="phone" className={labelClass}>
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="(239) 555-0199"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="interest" className={labelClass}>
            I&apos;m Interested In
          </label>
          <select
            id="interest"
            name="interest"
            value={formData.interest}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select Service...</option>
            <option value="Residential Construction">Residential Construction</option>
            <option value="Commercial Construction">Commercial Construction</option>
            <option value="Remodeling">Remodeling</option>
            <option value="Renovations">Renovations</option>
            <option value="Project Management">Project Management</option>
            <option value="Other">Other Project Inquiry</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className={labelClass}>
          How can We Help You? <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project vision..."
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="space-y-1.5">
          <label htmlFor="securityAnswer" className={labelClass}>
            Security: 10 + 4 = ? <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            id="securityAnswer"
            name="securityAnswer"
            required
            value={formData.securityAnswer}
            onChange={handleChange}
            placeholder="14"
            className={inputClass}
          />
        </div>

        <div className="flex items-start gap-2.5 pt-2 md:pt-4">
          <input
            type="checkbox"
            id="consent"
            name="consent"
            required
            checked={formData.consent}
            onChange={handleChange}
            className="w-4 h-4 rounded border-slate-300 accent-[#0D1117] mt-0.5"
          />
          <label htmlFor="consent" className="text-[11px] text-slate-500 leading-tight">
            I consent to Paragon General Contracting collecting my details.
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="w-full py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#0D1117] text-white hover:bg-slate-800 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 mt-2"
      >
        <span>{status.type === "submitting" ? "Sending..." : "Submit Inquiry"}</span>
        <Send className="w-3.5 h-3.5" />
      </button>
    </form>
  );
}
