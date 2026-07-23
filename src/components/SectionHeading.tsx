import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  centered?: boolean;
  inverse?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  badge,
  centered = true,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col mb-12 max-w-3xl ${
        centered ? "mx-auto text-center items-center" : "text-left items-start"
      }`}
    >
      {badge && (
        <span
          className={`inline-block px-3.5 py-1 mb-3 text-[11px] font-bold uppercase tracking-[0.2em] rounded-full ${
            inverse
              ? "bg-white/10 text-white border border-white/20"
              : "bg-black/5 text-black border border-black/10"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 ${
          inverse ? "text-white" : "text-black"
        }`}
      >
        {title}
      </h2>
      <div
        className={`h-[3px] w-20 rounded ${
          inverse ? "bg-white" : "bg-black"
        } mb-5`}
      />
      {subtitle && (
        <p
          className={`text-base md:text-lg font-light leading-relaxed ${
            inverse ? "text-zinc-300" : "text-zinc-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
