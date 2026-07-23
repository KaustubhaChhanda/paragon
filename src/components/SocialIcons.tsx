import React from "react";

// Official Facebook Icon with authentic brand color
export const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="12" fill="#1877F2" />
    <path
      d="M15.36 12.36h-2.16v7.44h-3.12v-7.44H8.64V9.6h1.44V7.92c0-2.04 1.2-3.12 3-3.12h2.28v2.76h-1.44c-.96 0-1.2.48-1.2 1.2v.84h2.64l-.36 2.76z"
      fill="#FFFFFF"
    />
  </svg>
);

// Official Instagram Icon with authentic vibrant gradient
export const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <defs>
      <linearGradient id="ig-grad-shared" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f09433" />
        <stop offset="25%" stopColor="#e6683c" />
        <stop offset="50%" stopColor="#dc2743" />
        <stop offset="75%" stopColor="#cc2366" />
        <stop offset="100%" stopColor="#bc1888" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#ig-grad-shared)" />
    <path
      d="M12 7.5c-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5 4.5-2.02 4.5-4.5-2.02-4.5-4.5-4.5zm0 7.4c-1.6 0-2.9-1.3-2.9-2.9s1.3-2.9 2.9-2.9 2.9 1.3 2.9 2.9-1.3 2.9-2.9 2.9zm4.35-7.75c-.52 0-.95.43-.95.95s.43.95.95.95.95-.43.95-.95-.43-.95-.95-.95z"
      fill="#FFFFFF"
    />
  </svg>
);

// Official Houzz Icon with brand color
export const HouzzIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <rect width="24" height="24" rx="6" fill="#4DBC15" />
    <path
      d="M12 19.5v-6.3l-4.8-2.7 4.8-2.7V1.5L4.8 5.55v10.2zm0-12.15l4.8 2.7-4.8 2.7v6.3l7.2-4.05V4.35L12 1.5z"
      fill="#FFFFFF"
    />
  </svg>
);
