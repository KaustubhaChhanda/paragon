"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface ParagonLogoProps {
  isTransparent?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function ParagonLogo({
  isTransparent = false,
  size = "md",
  className = "",
}: ParagonLogoProps) {
  const logoSrc = isTransparent
    ? "/images/paragon-logo-white.svg"
    : "/images/paragon-logo.svg";

  const heightClass =
    size === "sm"
      ? "h-7 sm:h-8"
      : size === "lg"
      ? "h-11 sm:h-13"
      : "h-8 sm:h-10 md:h-11";

  return (
    <Link
      href="/"
      className={`inline-flex items-center select-none transition-transform duration-300 hover:scale-[1.02] ${className}`}
      title="Paragon General Contracting"
    >
      <Image
        src={logoSrc}
        alt="Paragon General Contracting Logo"
        width={240}
        height={58}
        priority
        className={`${heightClass} w-auto object-contain`}
      />
    </Link>
  );
}
