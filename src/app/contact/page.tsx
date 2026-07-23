"use client";

import React from "react";
import Image from "next/image";
import { Phone, MapPin, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import AnimatedSection from "@/components/AnimatedSection";

export default function Contact() {
  return (
    <div className="overflow-hidden bg-white text-slate-900">
      {/* Hero Header with top clearance for fixed subpage header */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-28 bg-[#0D1117] text-white flex items-center justify-center border-b border-slate-800">
        <div className="absolute inset-0">
          <Image
            src="/images/projects/smithbathC021-copy.jpg"
            alt="Contact Paragon General Contracting"
            fill
            priority
            className="object-cover opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/60 to-[#0D1117]/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 pt-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white bg-white/10 px-4 py-1.5 rounded-full border border-white/20 inline-block backdrop-blur-md">
            Let&apos;s Discuss Your Project
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Vision & Consultation
          </h1>
          <p className="text-slate-300 text-sm md:text-base font-light tracking-wide max-w-lg mx-auto">
            Thank you for your interest in Paragon General Contracting. Reach our project managers directly or submit your parameters below.
          </p>
        </div>
      </section>

      {/* Form and Map Grid - Compact max-w-5xl */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Block: WHITE Compact Contact Form Card (7 Cols) */}
            <AnimatedSection
              direction="right"
              className="lg:col-span-7 bg-white text-slate-900 p-6 md:p-8 rounded-xl shadow-md border border-slate-200 flex flex-col justify-between"
            >
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0D1117] bg-slate-100 px-3 py-1 rounded-full border border-slate-200 inline-block">
                  Inquiry Form
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-bold leading-tight text-[#0D1117]">
                  Get In Touch
                </h3>
                <div className="h-[2px] w-10 bg-[#0D1117]" />
                <p className="text-slate-600 text-xs font-light leading-relaxed">
                  Fill out our project questionnaire below. Our construction managers will connect with you.
                </p>
              </div>

              {/* White theme compact inputs */}
              <ContactForm darkTheme={false} />
            </AnimatedSection>

            {/* Right Block: Compact Map Embed (5 Cols) */}
            <AnimatedSection
              direction="left"
              className="lg:col-span-5 relative rounded-xl overflow-hidden shadow-md border border-slate-200 min-h-[320px] lg:min-h-full"
            >
              <iframe
                title="Paragon Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3572.7758362402127!2d-81.76678232386927!3d26.171431691583095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88dae172ee86f183%3A0xe54e6fa7afdf8fa3!2s2780%20Horseshoe%20Dr%20S%20%231%2C%20Naples%2C%20FL%2034104!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Detail Block - Crisp White differentiating against footer */}
      <section className="py-16 bg-white border-t border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left mb-10">
            
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center md:items-start space-y-2.5 hover:border-[#0D1117] transition-colors">
              <div className="w-9 h-9 rounded-full bg-[#0D1117] text-white flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <h4 className="font-serif text-xs font-bold text-[#0D1117] uppercase tracking-wider">
                Telephone & Fax
              </h4>
              <ul className="text-slate-700 text-xs space-y-0.5">
                <li>Phone: <a href="tel:+12396437900" className="hover:text-[#0D1117] font-semibold">239.643.7900</a></li>
                <li>Fax: <span className="font-semibold">239.643.7902</span></li>
              </ul>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center md:items-start space-y-2.5 hover:border-[#0D1117] transition-colors">
              <div className="w-9 h-9 rounded-full bg-[#0D1117] text-white flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <h4 className="font-serif text-xs font-bold text-[#0D1117] uppercase tracking-wider">
                Office Location
              </h4>
              <p className="text-slate-700 text-xs font-semibold leading-relaxed">
                2780 S. Horseshoe Dr. Suite 1<br />Naples, FL 34104
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center md:items-start space-y-2.5 hover:border-[#0D1117] transition-colors">
              <div className="w-9 h-9 rounded-full bg-[#0D1117] text-white flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </div>
              <h4 className="font-serif text-xs font-bold text-[#0D1117] uppercase tracking-wider">
                Electronic Mail
              </h4>
              <p className="text-slate-700 text-xs font-semibold">
                <a href="mailto:info@paragonrealty.com" className="hover:text-[#0D1117]">info@paragonrealty.com</a>
              </p>
            </div>

          </div>

          <div className="text-center text-[10px] text-slate-500 font-light leading-relaxed space-y-1.5 border-t border-slate-200 pt-6">
            <p className="font-semibold text-slate-700">
              Paragon General Contracting, Inc. — License Number CGC-042126
            </p>
            <p>
              Paragon Realty, Inc. — Licensed Real Estate Broker &bull; Paragon Property Management, Inc. — Licensed Property Manager
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
