"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export interface GalleryItem {
  src: string;
  title: string;
  category: "condo" | "residential" | "commercial" | "remodeling";
  categoryLabel: string;
}

interface ImageGalleryProps {
  items: GalleryItem[];
}

export default function ImageGallery({ items }: ImageGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when Lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const categories = [
    { value: "all", label: "All Projects" },
    { value: "residential", label: "Residential Estates" },
    { value: "condo", label: "Condominium Renovations" },
    { value: "remodeling", label: "Remodeling" },
  ];

  const filteredItems = activeCategory === "all"
    ? items
    : items.filter((item) => item.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) =>
        prev === 0 ? filteredItems.length - 1 : prev! - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) =>
        prev === filteredItems.length - 1 ? 0 : prev! + 1
      );
    }
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Category Filter Buttons - Fully Responsive Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-4">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`px-3.5 py-1.5 sm:px-6 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeCategory === cat.value
                ? "bg-[#0D1117] text-white shadow-md"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Responsive Grid of Projects */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              key={item.src}
              className="relative aspect-4/3 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-200 group cursor-pointer"
              onClick={() => setLightboxIndex(index)}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-[#0D1117]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-6">
                <div className="flex justify-end">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 text-white backdrop-blur-md flex items-center justify-center">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-slate-300 uppercase">
                    {item.categoryLabel}
                  </span>
                  <h4 className="font-serif text-sm sm:text-lg font-bold text-white">
                    {item.title}
                  </h4>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Prettier Zero-Scroll Lightbox Modal Rendered via React Portal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6 overflow-hidden"
                onClick={() => setLightboxIndex(null)}
              >
                {/* Responsive Centered Modal Box */}
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative max-w-4xl w-full bg-[#0D1117] border border-slate-700/60 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] mx-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Responsive Modal Top Bar */}
                  <div className="flex items-center justify-between px-3.5 sm:px-6 py-2.5 sm:py-4 border-b border-slate-800 bg-[#161B22]">
                    <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
                      <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-[0.2em] bg-white/10 text-white border border-white/20 font-bold flex-shrink-0">
                        {filteredItems[lightboxIndex].categoryLabel}
                      </span>
                      <h3 className="font-serif text-xs sm:text-base font-bold text-white tracking-wide truncate">
                        {filteredItems[lightboxIndex].title}
                      </h3>
                    </div>
                    <button
                      onClick={() => setLightboxIndex(null)}
                      className="p-1.5 sm:p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex-shrink-0"
                      title="Close Lightbox"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Responsive Main Image View Container */}
                  <div className="relative w-full h-[42vh] sm:h-[62vh] bg-black flex items-center justify-center overflow-hidden">
                    <Image
                      src={filteredItems[lightboxIndex].src}
                      alt={filteredItems[lightboxIndex].title}
                      fill
                      className="object-contain p-1.5 sm:p-2"
                      sizes="(max-width: 1200px) 100vw, 1200px"
                      priority
                    />

                    {/* Responsive Left/Right Navigation Buttons */}
                    <button
                      onClick={handlePrev}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-white text-white hover:text-black border border-white/30 backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer shadow-xl z-20"
                      title="Previous Image"
                    >
                      <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-white text-white hover:text-black border border-white/30 backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer shadow-xl z-20"
                      title="Next Image"
                    >
                      <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  </div>

                  {/* Responsive Modal Bottom Counter Bar */}
                  <div className="px-3.5 sm:px-6 py-2.5 sm:py-3.5 bg-[#161B22] border-t border-slate-800 text-center text-[10px] sm:text-xs text-slate-400 font-light">
                    Project {lightboxIndex + 1} of {filteredItems.length} &bull; Tap close or outside to exit
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
