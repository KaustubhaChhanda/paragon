"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  rating?: number;
}

export default function TestimonialCard({
  quote,
  author,
  role = "Naples Homeowner",
  rating = 5,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl shadow-sm hover:shadow-md p-6 border border-slate-200 relative flex flex-col justify-between h-full group"
    >
      <div className="absolute top-5 right-5 text-slate-200 pointer-events-none">
        <Quote className="w-10 h-10 transform rotate-180" />
      </div>

      <div className="space-y-4 z-10">
        {/* Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={`w-3.5 h-3.5 ${
                index < rating
                  ? "fill-[#0D1117] text-[#0D1117]"
                  : "text-slate-200"
              }`}
            />
          ))}
        </div>

        {/* Compact Quote text */}
        <blockquote className="text-slate-700 text-xs md:text-sm font-light italic leading-relaxed">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>

      {/* Compact Author section */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#0D1117] text-white flex items-center justify-center font-bold text-xs font-serif flex-shrink-0">
          {author.charAt(0)}
        </div>
        <div>
          <div className="font-serif text-xs font-bold text-[#0D1117]">
            {author}
          </div>
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
            {role}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
