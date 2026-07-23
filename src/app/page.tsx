"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";

export default function Home() {
  const [activeWay, setActiveWay] = useState<number>(0);

  const ways = [
    {
      number: 1,
      title: "Comprehensive Coordination",
      subtitle: "Seamless Management from Start to Finish",
      text: "Numerous phases and stages go into every build project, such as luxury home construction and home additions. We make it our business to seamlessly coordinate each and every phase and ancillary service, such as design, decorating, moving, and storage. We do whatever it takes to provide our clients with the services they need to accomplish their project goals while minimizing the disruption to their lives.",
      subtext: "For example, while you are up north or simply away from Naples for a season, we can list, market and sell your current home, find a new home that meets your most discerning criteria, remodel either or both current and new homes for you, oversee and execute the design, decorating, and moving—in fact, absolutely every detail required for completion of your request without ever disrupting your life. When you return, you'll find all of your furnishings in place, with beds made and mints on the pillows. Few if any other builders or remodelers go to the lengths we go for every client.",
    },
    {
      number: 2,
      title: "Uncompromising Craftsmanship",
      subtitle: "Quality Materials & Expert Execution",
      text: "At Paragon General Contracting, we believe that true luxury is in the details. We collaborate with the region's finest subcontractors, master artisans, and structural designers to deliver unmatched quality in residential and commercial builds.",
      subtext: "Every piece of woodwork, custom stone installation, tile alignment, and paint coating is double-checked against our strict quality assurance protocol. We source premium materials that are built to withstand Florida's tropical environment while maintaining a timeless, high-end visual aesthetic.",
    },
    {
      number: 3,
      title: "Customer-Centric Transparency",
      subtitle: "On-Time, On-Budget, and Fully Connected",
      text: "We ensure our clients are fully involved and updated through every step of construction. Our professional project management approach keeps deadlines firm, materials documented, and budgets transparent.",
      subtext: "Using real-time status reporting and dedicated communication channels, we eliminate the guesswork and stress often associated with major renovations. Whether you are locally resident or remote, you will have continuous peace of mind knowing your property is in professional hands.",
    },
  ];

  const testimonials = [
    {
      quote: "Paul Alford and his excellent team at Paragon did a complete renovation of our beachfront Condo in Naples. Paragon worked closely with our Designer and us to get a major project done creatively, efficiently on time and on budget. The whole team is a pleasure to work with.",
      author: "Brad Morley",
      role: "Florida Beachfront Condo Owner",
    },
    {
      quote: "Paragon transformed our beachfront penthouse in Pelican Bay into a modern masterpiece. Their attention to structural detail, association approvals, and timeline management was outstanding throughout the entire renovation.",
      author: "Robert & Eleanor Vance",
      role: "Pelican Bay Penthouse Owners",
    },
    {
      quote: "Building a custom estate home in Pine Ridge while living in New York could have been stressful, but Paul and Linda kept us informed every week. The quality of millwork and finish work is second to none.",
      author: "David Sterling",
      role: "Pine Ridge Estate Owner",
    },
  ];

  return (
    <div className="overflow-hidden bg-white text-slate-900">
      {/* 1. Full Viewport Hero Banner (h-screen) with Transparent Floating Overlay */}
      <section className="relative h-screen min-h-[600px] sm:min-h-[680px] flex items-center justify-center text-white bg-[#0D1117] border-b border-slate-800 overflow-hidden">
        {/* Background Image covering full viewport */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/projects/Exterior-front-2-copy.jpg"
            alt="Paragon Premium Custom Home Architecture"
            fill
            priority
            className="object-cover opacity-60 scale-105"
            sizes="100vw"
          />
          {/* Multi-layer gradient overlays for background transparency & high readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D1117]/95 via-[#0D1117]/70 to-[#0D1117]/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-[#0D1117]/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full pt-16">
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] bg-white/10 text-white border border-white/30 backdrop-blur-md shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-200" />
              <span>Naples, Florida Premier General Contractor</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-serif text-3xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.15] sm:leading-[1.1] tracking-tight text-white drop-shadow-md"
            >
              Building Quality.<br />
              <span className="text-slate-200">
                Delivering Excellence.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-2xl drop-shadow-sm"
            >
              Professional general contracting and luxury construction services delivering dependable, high-end results for residential estates and commercial developments.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4 pt-2 sm:pt-4"
            >
              <Link
                href="/contact"
                className="w-full sm:w-auto text-center px-8 py-3.5 sm:py-4 bg-white text-[#0D1117] hover:bg-slate-200 rounded-xl font-bold tracking-widest text-xs uppercase transition-all duration-300 shadow-xl cursor-pointer"
              >
                Request a Custom Quote
              </Link>
              <Link
                href="/projects"
                className="w-full sm:w-auto text-center px-8 py-3.5 sm:py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold tracking-widest text-xs uppercase border border-white/30 backdrop-blur-md transition-all duration-300 cursor-pointer"
              >
                View Our Portfolio
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Company Overview */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <AnimatedSection direction="right" className="space-y-5 sm:space-y-6">
              <SectionHeading
                title="We Epitomize Excellence In Every Endeavor."
                badge="Who We Are"
                centered={false}
              />
              <p className="text-slate-800 font-serif text-lg sm:text-xl font-medium leading-relaxed italic border-l-2 border-[#0D1117] pl-4">
                &ldquo;The word paragon means exemplary of a particular quality. In our case, that quality is surpassing the highest possible standards.&rdquo;
              </p>
              <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
                Since 1995, Paragon has been a premier construction company in Naples, Florida for single-family homes, estate homes, beachfront residences, condominium remodeling, home additions and more. Our dedication to our clients, vigilance in remaining an industry leader and reputation for condominium (including high-rise condominium) and single-family home construction services in the area are unmatched.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2 sm:pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-slate-100 rounded-full flex items-center justify-center text-[#0D1117] border border-slate-200 flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0D1117]">Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-slate-100 rounded-full flex items-center justify-center text-[#0D1117] border border-slate-200 flex-shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0D1117]">30+ Years Naples Experience</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" className="relative h-[320px] sm:h-[480px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
              <Image
                src="/images/projects/LionsGate-002-copy-1.jpg"
                alt="Luxury living interior build by Paragon"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 3. Proud Members Section - Responsive Logos */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#0D1117] uppercase mb-4 sm:mb-6 inline-block bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            Proud Members of Recognized Construction Associations
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-16 my-4 sm:my-6">
            <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center justify-center w-28 h-16 sm:w-36 sm:h-20 relative shadow-sm border border-slate-200 hover:border-[#0D1117] hover:scale-105 transition-all duration-300">
              <Image
                src="/images/logos/logos_0002_Vector-Smart-Object.jpg"
                alt="NAHB Logo"
                fill
                className="object-contain p-2 sm:p-3"
              />
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center justify-center w-28 h-16 sm:w-36 sm:h-20 relative shadow-sm border border-slate-200 hover:border-[#0D1117] hover:scale-105 transition-all duration-300">
              <Image
                src="/images/logos/logos_0001_Vector-Smart-Object.jpg"
                alt="FHBA Logo"
                fill
                className="object-contain p-2 sm:p-3"
              />
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center justify-center w-28 h-16 sm:w-36 sm:h-20 relative shadow-sm border border-slate-200 hover:border-[#0D1117] hover:scale-105 transition-all duration-300">
              <Image
                src="/images/logos/logos_0000_Vector-Smart-Object.jpg"
                alt="CBIA Logo"
                fill
                className="object-contain p-2 sm:p-3"
              />
            </div>
          </div>
          <p className="max-w-3xl mx-auto text-xs text-slate-500 leading-relaxed font-light mt-3 sm:mt-4">
            Delivering premier general contracting, custom single-family luxury residences, high-rise condominium remodeling, and beachfront property updates in Naples, Florida.
          </p>
        </div>
      </section>

      {/* 4. Core Services */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Core Services"
            subtitle="Professional craftsmanship and project management for premium developments"
            badge="Expertise"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12">
            <AnimatedSection delay={0.05}>
              <ServiceCard
                number="01"
                title="General Contracting"
                description="Comprehensive construction supervision, permitting management, and subcontractor coordination, delivering high-end builds on schedule."
                href="/services#contracting"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <ServiceCard
                number="02"
                title="Residential Construction"
                description="Luxury custom estate homes, single-family developments, and beachfront residences designed for structural integrity and longevity."
                href="/services#residential"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <ServiceCard
                number="03"
                title="Commercial Construction"
                description="Premium office buildouts, retail construction, and commercial contracting tailored to meet corporate standards and functional excellence."
                href="/services#commercial"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <ServiceCard
                number="04"
                title="Home Remodeling"
                description="Transformative expansions, custom kitchen details, high-end bathrooms, and room additions designed to maximize property value and style."
                href="/services#remodeling"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.25}>
              <ServiceCard
                number="05"
                title="Renovation Services"
                description="High-rise condominium renovations and historical property updates, navigating strict association rules and coastal building regulations."
                href="/services#renovations"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <ServiceCard
                number="06"
                title="Project Management"
                description="Professional end-to-end administration, strict timeline enforcement, and total cost transparency for stress-free building experiences."
                href="/services#management"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Paragon */}
      <section className="py-16 sm:py-24 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Choose Paragon"
            subtitle="Three core principles that define our commitment to your project's success"
            badge="Why Choose Us"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-8 sm:mt-12">
            {/* Responsive Step Selection Buttons (Col 4) */}
            <div className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto pb-3 lg:pb-0 scrollbar-none">
              {ways.map((way, idx) => (
                <button
                  key={way.number}
                  onClick={() => setActiveWay(idx)}
                  className={`w-full text-left p-4 sm:p-6 rounded-xl border transition-all duration-300 cursor-pointer flex items-center gap-3 sm:gap-4 flex-shrink-0 min-w-[240px] sm:min-w-[280px] ${
                    activeWay === idx
                      ? "bg-[#0D1117] text-white border-[#0D1117] shadow-lg"
                      : "bg-white hover:bg-slate-100 border-slate-200 text-slate-800"
                  }`}
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm font-serif flex-shrink-0 ${
                      activeWay === idx ? "bg-white text-[#0D1117]" : "bg-slate-100 text-[#0D1117]"
                    }`}
                  >
                    {way.number}
                  </div>
                  <div>
                    <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${activeWay === idx ? "text-slate-300" : "text-slate-400"}`}>
                      Pillar {way.number}
                    </span>
                    <h4 className="font-serif text-xs sm:text-sm font-bold">
                      {way.title}
                    </h4>
                  </div>
                  <ChevronRight
                    className={`ml-auto w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
                      activeWay === idx ? "text-white translate-x-1" : "text-slate-400"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Step Content Container (Col 8) */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl min-h-[360px] sm:min-h-[400px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWay}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4 sm:space-y-6"
                >
                  <div>
                    <span className="text-[11px] sm:text-xs font-bold text-[#0D1117] uppercase tracking-widest">
                      {ways[activeWay].subtitle}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-[#0D1117] mt-1">
                      {ways[activeWay].title}
                    </h3>
                  </div>

                  <p className="text-slate-700 leading-relaxed text-xs sm:text-base font-light">
                    {ways[activeWay].text}
                  </p>

                  <p className="text-slate-600 leading-relaxed text-xs sm:text-sm font-light border-l-2 border-[#0D1117] pl-3 sm:pl-4 italic">
                    {ways[activeWay].subtext}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6 border-t border-slate-100 flex justify-end mt-4 sm:mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D1117] hover:text-slate-600 transition-colors"
                >
                  <span>Learn more about our methodology</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Projects Preview */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12">
            <SectionHeading
              title="Featured Construction Portfolios"
              subtitle="Explore selections of our finest luxury renovations and custom homes in Naples"
              badge="Our Work"
              centered={false}
            />
            <Link
              href="/projects"
              className="mt-4 md:mt-0 px-6 py-3 sm:py-3.5 bg-[#0D1117] text-white rounded-xl font-bold hover:bg-slate-800 text-xs uppercase tracking-wider transition-colors duration-300 text-center cursor-pointer flex items-center justify-center gap-2 shadow-md"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AnimatedSection delay={0.1} className="relative group overflow-hidden rounded-2xl aspect-4/3 shadow-lg border border-slate-200">
              <Image
                src="/images/projects/Tamarind-1-copy-1.jpg"
                alt="Tamarind Custom Kitchen Build"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/85 via-[#0D1117]/30 to-transparent flex flex-col justify-end p-5 sm:p-6">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Luxury Residential</span>
                <h4 className="font-serif text-base sm:text-lg font-bold text-white mt-1">Tamarind Home Remodel</h4>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2} className="relative group overflow-hidden rounded-2xl aspect-4/3 shadow-lg border border-slate-200">
              <Image
                src="/images/projects/meridian-004-copy.jpg"
                alt="Meridian Condominium Renovation"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/85 via-[#0D1117]/30 to-transparent flex flex-col justify-end p-5 sm:p-6">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Condo Renovation</span>
                <h4 className="font-serif text-base sm:text-lg font-bold text-white mt-1">Meridian High-Rise Condo</h4>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="relative group overflow-hidden rounded-2xl aspect-4/3 shadow-lg border border-slate-200">
              <Image
                src="/images/projects/pine-ridge-estates-home2.jpg"
                alt="Pine Ridge Custom Estate Build"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/85 via-[#0D1117]/30 to-transparent flex flex-col justify-end p-5 sm:p-6">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Estate Construction</span>
                <h4 className="font-serif text-base sm:text-lg font-bold text-white mt-1">Pine Ridge Custom Estate</h4>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 7. Testimonials (3 Cards in 3-Column Grid) */}
      <section className="py-16 sm:py-24 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="People Value Paragon"
            subtitle="Hear what our luxury development and condo renovation clients have to say"
            badge="Client Testimonials"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
            {testimonials.map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <TestimonialCard
                  quote={item.quote}
                  author={item.author}
                  role={item.role}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pre-Footer CTA Banner (LIGHT background to differentiate from dark footer) */}
      <section className="relative py-16 sm:py-20 bg-slate-100 text-slate-900 text-center overflow-hidden border-t border-slate-200">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D1117] mb-3 sm:mb-4">
            Make Your Visions Become A Reality
          </h2>
          <p className="text-slate-600 font-light text-sm sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto">
            Ready to design, plan, or build your next estate home or luxury condo project? Let&rsquo;s talk details.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3.5 sm:py-4 bg-[#0D1117] text-white hover:bg-slate-800 rounded-xl font-bold tracking-wider text-xs uppercase transition-all duration-300 shadow-xl cursor-pointer"
          >
            Let&rsquo;s Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
