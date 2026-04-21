import React from "react";

export default function BrandMark({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="32" cy="32" r="30" stroke="#D4A574" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="22" stroke="#D4A574" strokeWidth="0.7" opacity="0.5" />
      <circle cx="32" cy="32" r="14" stroke="#D4A574" strokeWidth="1" />
      <g stroke="#D4A574" strokeWidth="1.4" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="18" />
        <line x1="32" y1="46" x2="32" y2="56" />
        <line x1="8" y1="32" x2="18" y2="32" />
        <line x1="46" y1="32" x2="56" y2="32" />
        <line x1="15" y1="15" x2="22" y2="22" />
        <line x1="42" y1="42" x2="49" y2="49" />
        <line x1="49" y1="15" x2="42" y2="22" />
        <line x1="22" y1="42" x2="15" y2="49" />
      </g>
      <circle cx="32" cy="32" r="4" fill="#F0C787" />
    </svg>
  );
}
