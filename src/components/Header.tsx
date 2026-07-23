"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ParagonLogo from "./ParagonLogo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 20;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change during render
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "SERVICES", href: "/services" },
    { name: "PROJECTS", href: "/projects" },
    { name: "ABOUT US", href: "/about" },
    { name: "CONTACT US", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent text-white py-5"
          : "bg-white/95 text-zinc-900 shadow-md border-b border-zinc-200/80 backdrop-blur-md py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Official Paragon Logo (Red Square inside White Square Mark) */}
          <ParagonLogo isTransparent={isTransparent} />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 text-xs font-bold tracking-widest transition-all duration-300 relative ${
                    isActive
                      ? isTransparent
                        ? "text-white font-extrabold"
                        : "text-black font-extrabold"
                      : isTransparent
                      ? "text-zinc-200 hover:text-white"
                      : "text-zinc-700 hover:text-black"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className={`absolute bottom-0 left-4 right-4 h-[2px] rounded-full ${
                        isTransparent ? "bg-white" : "bg-black"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Phone Header Button */}
          <div className="hidden xl:flex items-center">
            <a
              href="tel:+12396437900"
              className={`flex items-center gap-2 font-bold text-xs tracking-widest transition-all duration-300 px-6 py-2.5 rounded-full cursor-pointer ${
                isTransparent
                  ? "bg-white/15 hover:bg-white/25 text-white border border-white/35 backdrop-blur-md"
                  : "bg-[#0D1117] text-white hover:bg-zinc-800 shadow-md"
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>CALL US</span>
            </a>
          </div>

          {/* Mobile menu bar - Icon ONLY for Call Button */}
          <div className="xl:hidden flex items-center gap-3">
            <a
              href="tel:+12396437900"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                isTransparent
                  ? "bg-white/20 text-white border border-white/30 backdrop-blur-md"
                  : "bg-[#0D1117] text-white shadow-sm"
              }`}
              title="Call Us (239) 643-7900"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isTransparent ? "text-white hover:bg-white/10" : "text-zinc-900 hover:bg-zinc-100"
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden bg-white text-zinc-900 border-t border-zinc-200 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-bold tracking-wider ${
                      isActive
                        ? "bg-[#0D1117] text-white shadow-sm"
                        : "text-zinc-800 hover:bg-zinc-100 hover:text-black"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between px-4">
                <span className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">Naples, FL</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
