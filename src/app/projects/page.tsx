"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ImageGallery, { GalleryItem } from "@/components/ImageGallery";

export default function Projects() {
  const portfolioItems: GalleryItem[] = [
    {
      src: "/images/projects/Exterior-front-2-copy.jpg",
      title: "Naples Estate Front Exterior",
      category: "residential",
      categoryLabel: "Residential Construction",
    },
    {
      src: "/images/projects/LionsGate-002-copy-1.jpg",
      title: "Lions Gate Great Room",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/LionsGate-003-copy.jpg",
      title: "Lions Gate Master Bedroom",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/LionsGate-005-copy.jpg",
      title: "Lions Gate Front Entryway",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/meridian-004-copy.jpg",
      title: "Meridian High-Rise Living Room",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/meridian-009.jpg",
      title: "Meridian Condo Great Room",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/meridian-015-copy.jpg",
      title: "Meridian Master Suite",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/Morley-Living-Room-2-copy-1.jpg",
      title: "Morley Beachfront Living Area",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/Morley-Dining-Kitchen-2-copy.jpg",
      title: "Morley Dining Room & Kitchen",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/Morley-Master-Bathroom-2-copy.jpg",
      title: "Morley Custom Master Bathroom",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/pine-ridge-estates-home2.jpg",
      title: "Pine Ridge Custom Estate Build",
      category: "residential",
      categoryLabel: "Residential Construction",
    },
    {
      src: "/images/projects/port-royal-gordon-drive-home2.jpg",
      title: "Port Royal Waterfront Estate",
      category: "residential",
      categoryLabel: "Residential Construction",
    },
    {
      src: "/images/projects/vanderbilt-beach-the-dunes-condo-a1.jpg",
      title: "The Dunes Condo Living Room",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/vanderbilt-beach-the-dunes-condo-b1.jpg",
      title: "The Dunes Penthouse Balcony View",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/vanderbilt-beach-the-dunes-condo-b2.jpg",
      title: "The Dunes Custom Kitchen",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/kaleah-bay-condo-1.jpg",
      title: "Kaleah Bay Great Room Remodel",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/kaleah-bay-condo-2.jpg",
      title: "Kaleah Bay Kitchen Island",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/pelican-bay-contemporary-condo-1.jpg",
      title: "Pelican Bay Contemporary Dining",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/pelican-bay-contemporary-condo-16.jpg",
      title: "Pelican Bay Lounge Remodel",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/pelican-bay-the-heron-condo1.jpg",
      title: "The Heron Condo Great Room",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/pelican-bay-the-heron-condo14.jpg",
      title: "The Heron Spa Bath Renovations",
      category: "condo",
      categoryLabel: "Condo Renovation",
    },
    {
      src: "/images/projects/Tamarind-1-copy-1.jpg",
      title: "Tamarind Contemporary Kitchen",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/Tamarind-12-copy.jpg",
      title: "Tamarind Custom Bath Details",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/GreatRoom-copy-1.jpg",
      title: "Custom Great Room Millwork",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/GuestBath-2-copy.jpg",
      title: "Luxury Guest Bath Redesign",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/Pool-2-copy.jpg",
      title: "Luxury Pool Deck & Lanai Addition",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/smithbathC021-copy.jpg",
      title: "Smith Luxury Custom Bath",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
    {
      src: "/images/projects/SmithkitchC023-1.jpg",
      title: "Smith Luxury Custom Kitchen",
      category: "remodeling",
      categoryLabel: "Remodeling",
    },
  ];

  return (
    <div className="overflow-hidden bg-white text-slate-900">
      {/* Hero Header with top clearance for fixed subpage header */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-28 bg-[#0D1117] text-white flex items-center justify-center border-b border-slate-800">
        <div className="absolute inset-0">
          <Image
            src="/images/projects/Tamarind-1-copy-1.jpg"
            alt="Paragon completed construction projects banner"
            fill
            priority
            className="object-cover opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/60 to-[#0D1117]/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 pt-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white bg-white/10 px-4 py-1.5 rounded-full border border-white/20 inline-block backdrop-blur-md">
            Our Portfolio
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Completed Projects
          </h1>
          <p className="text-slate-300 text-sm md:text-base font-light tracking-wide max-w-lg mx-auto">
            Explore our comprehensive gallery of custom-built estates, luxury renovations, and finished contracts in Naples, FL.
          </p>
        </div>
      </section>

      {/* Completed Projects Gallery Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Project Gallery"
            subtitle="Filter and browse our comprehensive list of luxury home and beachfront condominium developments"
            badge="Project Archive"
          />

          <ImageGallery items={portfolioItems} />
        </div>
      </section>

      {/* Pre-Footer Brand CTA Block */}
      <section className="py-20 bg-slate-100 text-slate-900 text-center border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <Link href="/" className="flex flex-col items-center select-none group">
            <span className="font-serif text-3xl font-extrabold tracking-widest text-[#0D1117] group-hover:text-slate-600 transition-colors">
              PARAGON
            </span>
            <span className="text-[10px] uppercase tracking-[0.45em] text-slate-500 font-semibold -mt-1 pl-0.5">
              General Contracting
            </span>
          </Link>
          <h3 className="font-serif text-2xl md:text-4xl font-extrabold text-[#0D1117]">
            Ready to Build Your Vision?
          </h3>
          <p className="text-slate-600 text-xs md:text-sm font-bold uppercase tracking-widest">
            Licensed General Contractors in Naples, FL
          </p>
          <p className="text-slate-600 font-light text-xs md:text-sm max-w-md mx-auto leading-relaxed">
            Ready to design or construct your custom residential estate, remodel an expansive kitchen, or renovate a high-rise beachfront balcony? Connect with our project managers today.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0D1117] hover:bg-slate-800 text-white font-bold tracking-wider text-xs uppercase rounded-xl transition-colors duration-300 shadow-xl cursor-pointer"
            >
              <span>Initiate Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
