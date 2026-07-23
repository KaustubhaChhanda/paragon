"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  onClick?: () => void;
}

export default function ProjectCard({
  title,
  category,
  image,
  onClick,
}: ProjectCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover="hover"
      className="relative rounded-xl overflow-hidden shadow-md cursor-pointer aspect-4/3 group"
    >
      {/* Background Image */}
      <motion.div
        variants={{
          hover: { scale: 1.06 },
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full h-full relative"
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </motion.div>

      {/* Hover Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        variants={{
          hover: { opacity: 1 },
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent flex flex-col justify-end p-6"
      >
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-gold">
              {category}
            </span>
            <h4 className="font-serif text-lg font-bold text-white leading-tight">
              {title}
            </h4>
          </div>
          <div className="w-9 h-9 rounded-full bg-brand-red text-white flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 delay-75">
            <Maximize2 className="w-4 h-4" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
