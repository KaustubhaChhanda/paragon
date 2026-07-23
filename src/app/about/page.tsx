"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  const team = [
    {
      name: "Paul Alford",
      role: "President & Founder",
      image: "/images/team/Screen-Shot-2019-04-11-at-2.59.11-PM.png",
      bio: "Paul has over 30 years of custom building experience in Southwest Florida, guiding Paragon's commitment to quality craftsmanship, coastal engineering, and detailed client coordination.",
    },
    {
      name: "Linda Alford",
      role: "VP of Design & Client Relations",
      image: "/images/team/Screen-Shot-2019-04-11-at-2.59.22-PM.png",
      bio: "Linda oversees interior design collaborations, vendor selection, and association approvals, ensuring each client's vision translates perfectly to the finished space.",
    },
    {
      name: "Marcus Alford",
      role: "Director of Field Operations",
      image: "/images/team/Screen-Shot-2019-04-11-at-3.06.58-PM.png",
      bio: "Marcus coordinates project timelines, subcontractor scheduling, and building inspectors on site, maintaining Paragon's strict standards for quality and speed.",
    },
  ];

  const values = [
    {
      number: "01",
      title: "Exemplary Quality",
      description: "Our name 'Paragon' represents our primary focus: delivering building results that surpass standard construction parameters.",
    },
    {
      number: "02",
      title: "Customer Alignment",
      description: "We orchestrate moving, decoration, storage, and approvals to ensure the remodeling process is completely stress-free.",
    },
    {
      number: "03",
      title: "Structural Integrity",
      description: "We employ resilient materials, strict compliance check-ups, and expert subcontractors to build structures that last.",
    },
    {
      number: "04",
      title: "Honorable Ethics",
      description: "We are committed to long-term client success and transparency. We manage budgets and schedules honorably.",
    },
  ];

  return (
    <div className="overflow-hidden bg-white text-slate-900">
      {/* Hero Header with top clearance for fixed subpage header */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-28 bg-[#0D1117] text-white flex items-center justify-center border-b border-slate-800">
        <div className="absolute inset-0">
          <Image
            src="/images/projects/LionsGate-003-copy.jpg"
            alt="About Paragon Companies"
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/60 to-[#0D1117]/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 pt-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white bg-white/10 px-4 py-1.5 rounded-full border border-white/20 inline-block backdrop-blur-md">
            About Our Company
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Our Story & Operational Principles
          </h1>
          <p className="text-slate-300 text-sm md:text-base font-light tracking-wide max-w-xl mx-auto">
            Established in 1995, building premier custom estates and high-rise condominium transformations in Naples, Florida.
          </p>
        </div>
      </section>

      {/* 1. Company Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right" className="space-y-6">
              <span className="text-xs font-bold text-[#0D1117] uppercase tracking-[0.2em]">
                Naples General Contracting
              </span>
              <h2 className="font-serif text-3xl md:text-4.5xl font-bold text-[#0D1117] leading-tight">
                Crafting Custom Spaces Since 1995
              </h2>
              <div className="h-1 w-16 bg-[#0D1117] rounded" />
              <p className="text-slate-700 text-sm md:text-base font-light leading-relaxed">
                Paragon General Contracting, Inc. is a luxury construction company providing residential and commercial contracting services. The company focuses on delivering quality construction projects, renovations, and property improvements with an emphasis on craftsmanship, reliability, and client satisfaction.
              </p>
              <p className="text-slate-650 text-sm font-light leading-relaxed">
                Over the past three decades, we have built a distinct reputation in Southwest Florida by mastering the details of high-rise condominium approvals, property value analytics, and custom residential building constraints. We deliver custom residences that serve as long-term financial assets and premium homes.
              </p>
            </AnimatedSection>

            <AnimatedSection direction="left" className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
              <Image
                src="/images/projects/DSC4800-copy.jpg"
                alt="Custom residential craftsmanship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 2. Mission & Values Section */}
      <section className="py-24 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Mission & Values"
            subtitle="The operational pillars that define our reputation and client trust"
            badge="Company Philosophy"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {values.map((item, idx) => (
              <AnimatedSection
                key={idx}
                delay={idx * 0.1}
                className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col space-y-4 hover:shadow-md hover:border-[#0D1117] transition-all duration-300 group"
              >
                <div className="font-serif text-4xl font-extrabold text-[#0D1117] group-hover:text-slate-600 transition-colors duration-300">
                  {item.number}
                </div>
                <h4 className="font-serif text-lg font-bold text-[#0D1117]">
                  {item.title}
                </h4>
                <p className="text-slate-600 text-xs font-light leading-relaxed">
                  {item.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Construction Experience Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Block: Image Grid */}
            <div className="relative grid grid-cols-2 gap-4 lg:order-1">
              <div className="relative h-[260px] rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <Image
                  src="/images/projects/pine-ridge-estates-home2.jpg"
                  alt="Waterfront residential construction"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-[260px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 mt-8">
                <Image
                  src="/images/projects/meridian-004-copy.jpg"
                  alt="High-rise condominium renovations"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Block: Content details */}
            <AnimatedSection direction="left" className="space-y-6 lg:order-2">
              <span className="text-xs font-bold text-[#0D1117] uppercase tracking-[0.2em]">
                Unrivaled Capability
              </span>
              <h2 className="font-serif text-3xl md:text-4.5xl font-bold text-[#0D1117] leading-tight">
                Our Construction Experience
              </h2>
              <div className="h-1 w-16 bg-[#0D1117] rounded" />
              <p className="text-slate-700 text-sm md:text-base font-light leading-relaxed">
                Building in Naples, Florida requires a deep understanding of coastal zoning regulations, strict local building codes, and environmental restrictions. Over 30 years, Paragon has successfully navigated these challenges.
              </p>
              <ul className="space-y-3.5 text-sm text-slate-700 font-light">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0D1117] flex-shrink-0 mt-0.5" />
                  <span>Deep expertise in single-family beachfront home structural engineering.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0D1117] flex-shrink-0 mt-0.5" />
                  <span>Licensed Community Association Management (CAM) knowledge for high-rise condos.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0D1117] flex-shrink-0 mt-0.5" />
                  <span>A solid history of building code approvals and municipal relationships in Collier County.</span>
                </li>
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 4. Commitment to Quality Section */}
      <section className="py-24 bg-[#0D1117] text-white relative overflow-hidden border-t border-b border-slate-800">
        <div className="absolute inset-0">
          <Image
            src="/images/projects/LionsGate-005-copy.jpg"
            alt="Paragon commitment to quality banner background"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0D1117]/85" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white bg-white/10 px-4 py-1.5 rounded-full border border-white/20 inline-block">
            Uncompromising Standards
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Our Commitment to Quality
          </h2>
          <div className="h-[2px] w-16 bg-white mx-auto rounded" />
          <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed max-w-3xl mx-auto">
            At Paragon, we believe that true luxury lies in the details. We do not compromise on materials, subcontractors, or timelines. We collaborate only with the finest local sub-contractors, master artisans, and designers to ensure that your home is as sturdy as it is stunning.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 max-w-4xl mx-auto text-left">
            <div className="bg-white/5 border border-white/15 p-6 rounded-2xl backdrop-blur-md space-y-3 hover:border-white/40 transition-colors">
              <h4 className="font-serif text-lg font-bold text-white">Artisan Collaboration</h4>
              <p className="text-slate-400 text-xs font-light leading-relaxed">We source expert woodworkers, stone-cutters, and finish carpenters to execute custom details flawlessly.</p>
            </div>
            <div className="bg-white/5 border border-white/15 p-6 rounded-2xl backdrop-blur-md space-y-3 hover:border-white/40 transition-colors">
              <h4 className="font-serif text-lg font-bold text-white">Subcontractor Audits</h4>
              <p className="text-slate-400 text-xs font-light leading-relaxed">Every plumber, electrician, and structural engineer undergoes thorough qualification screening.</p>
            </div>
            <div className="bg-white/5 border border-white/15 p-6 rounded-2xl backdrop-blur-md space-y-3 hover:border-white/40 transition-colors">
              <h4 className="font-serif text-lg font-bold text-white">Material Integrity</h4>
              <p className="text-slate-400 text-xs font-light leading-relaxed">We source premium wood, stone, glass, and steel built to withstand the humid Florida environment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Leadership Team Section */}
      <section id="team" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Leadership Team"
            subtitle="Experienced builders and designers committed to project excellence"
            badge="Management"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {team.map((member, idx) => (
              <AnimatedSection
                key={member.name}
                delay={idx * 0.15}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-[#0D1117] transition-all duration-300 flex flex-col items-center text-center space-y-5 group"
              >
                <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-[#0D1117] ring-4 ring-[#0D1117]/10 shadow-md flex-shrink-0 bg-slate-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top scale-[1.55] translate-y-1 group-hover:scale-[1.65] transition-transform duration-500"
                    sizes="144px"
                  />
                </div>
                <div className="space-y-2 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#0D1117] group-hover:text-slate-600 transition-colors">
                      {member.name}
                    </h3>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 block mt-1">
                      {member.role}
                    </span>
                    <p className="text-slate-650 text-xs font-light leading-relaxed mt-4">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Action CTA */}
      <section className="py-20 bg-slate-50 text-center border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h3 className="font-serif text-3xl font-bold text-[#0D1117]">
            Build Your Legacy Property with Us
          </h3>
          <p className="text-slate-600 font-light text-sm max-w-md mx-auto">
            Let&apos;s translate your custom blueprint, condo design layout, or remodeling list into high-end construction results.
          </p>
          <div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0D1117] hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md cursor-pointer"
            >
              <span>Initiate Project Consultation</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
