import React from "react";

export default function Kyial({
  className,
  stroke = "#D4A574",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 60"
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth="1.2"
      aria-hidden
    >
      <path
        d="M 5 30 Q 20 5 35 30 T 65 30 T 95 30 T 125 30 T 155 30 T 195 30"
        strokeLinecap="round"
      />
      <circle cx="35" cy="30" r="2.5" fill={stroke} />
      <circle cx="95" cy="30" r="2.5" fill={stroke} />
      <circle cx="155" cy="30" r="2.5" fill={stroke} />
    </svg>
  );
}
