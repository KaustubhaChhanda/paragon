"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Mail, ChevronRight } from "lucide-react";
import { FacebookIcon } from "./SocialIcons";
import ParagonLogo from "./ParagonLogo";

export default function Footer() {
  return (
    <footer className="bg-[#0D1117] text-white border-t border-slate-800 pt-12 sm:pt-16">
      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 text-center md:text-left">
        
        {/* Column 1: Logo & Facebook Social Link ONLY */}
        <div className="flex flex-col items-center md:items-start space-y-4 sm:space-y-5">
          {/* Official Paragon Logo Mark */}
          <ParagonLogo isTransparent={true} size="lg" />
          <p className="text-xs text-slate-400 max-w-xs font-light leading-relaxed">
            Naples&apos; premier general contractors specializing in custom luxury construction, beachfront renovations, and professional project management.
          </p>

          {/* Facebook Logo ONLY (No Circle, Larger Icon) */}
          <div className="pt-1 sm:pt-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block mb-2 sm:mb-3">
              Follow Us
            </span>
            <a
              href="https://www.facebook.com/ParagonGeneralContracting/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform duration-300 hover:scale-110"
              title="Follow us on Facebook"
            >
              <FacebookIcon className="w-7 h-7 sm:w-9 sm:h-9 text-slate-300 hover:text-[#1877F2] transition-colors" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col items-center md:items-start space-y-3 sm:space-y-4">
          <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase border-b border-slate-800 pb-2 w-full max-w-xs text-center md:text-left">
            Core Services
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>
              <Link href="/services#residential" className="hover:text-white transition-colors flex items-center gap-2 justify-center md:justify-start group">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                <span>Residential Construction</span>
              </Link>
            </li>
            <li>
              <Link href="/services#commercial" className="hover:text-white transition-colors flex items-center gap-2 justify-center md:justify-start group">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                <span>Commercial Construction</span>
              </Link>
            </li>
            <li>
              <Link href="/services#remodeling" className="hover:text-white transition-colors flex items-center gap-2 justify-center md:justify-start group">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                <span>Home Remodeling</span>
              </Link>
            </li>
            <li>
              <Link href="/services#renovations" className="hover:text-white transition-colors flex items-center gap-2 justify-center md:justify-start group">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                <span>Renovation Services</span>
              </Link>
            </li>
            <li>
              <Link href="/services#management" className="hover:text-white transition-colors flex items-center gap-2 justify-center md:justify-start group">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                <span>Project Management</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact details */}
        <div className="flex flex-col items-center md:items-start space-y-3 sm:space-y-4">
          <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase border-b border-slate-800 pb-2 w-full max-w-xs text-center md:text-left">
            Contact Details
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li className="flex items-start justify-center md:justify-start gap-2.5">
              <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                2780 S. Horseshoe Dr, Suite 1<br />Naples, FL 34104
              </span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2.5">
              <Phone className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <a href="tel:+12396437900" className="hover:text-white transition-colors font-semibold">
                239-643-7900
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2.5">
              <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <a href="mailto:info@paragonrealty.com" className="hover:text-white transition-colors">
                info@paragonrealty.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Integrated Copyright Sub-Footer */}
      <div className="bg-[#0D1117] py-5 sm:py-6 border-t border-slate-800/70 text-center text-[10px] sm:text-[11px] text-slate-400 tracking-wider font-light">
        <div className="px-4 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Paragon General Contracting, Inc. &bull; All Rights Reserved</span>
          <span className="text-slate-400 text-[10px] sm:text-[11px]">Maintained by Kinetic Thoughts LLC</span>
        </div>
      </div>
    </footer>
  );
}
