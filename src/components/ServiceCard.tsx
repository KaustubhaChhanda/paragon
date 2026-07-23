"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  href: string;
  actionText?: string;
}

export default function ServiceCard({
  number,
  title,
  description,
  href,
  actionText = "Learn More",
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-zinc-200 hover:border-black p-8 flex flex-col justify-between h-full group transition-all duration-300"
    >
      <div>
        <div className="font-serif text-4xl font-extrabold text-black mb-5 tracking-tight">
          {number}
        </div>
        <h3 className="font-serif text-xl font-bold text-black mb-3 group-hover:text-zinc-600 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-zinc-600 text-xs md:text-sm leading-relaxed mb-6 font-light">
          {description}
        </p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black hover:text-zinc-600 transition-colors"
      >
        <span>{actionText}</span>
        <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1.5 transition-transform duration-300" />
      </Link>
    </motion.div>
  );
}
