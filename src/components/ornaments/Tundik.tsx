import React from "react";

interface TundikProps {
  size?: number;
  opacity?: number;
  className?: string;
  rays?: number;
  stroke?: string;
}

export default function Tundik({
  size = 400,
  opacity = 0.5,
  className,
  rays = 40,
  stroke = "#D4A574",
}: TundikProps) {
  const cx = 400;
  const cy = 400;
  const step = 360 / rays;
  return (
    <svg
      viewBox="0 0 800 800"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={{ opacity }}
      aria-hidden
    >
      <circle cx={cx} cy={cy} r="395" stroke={stroke} strokeWidth="1" />
      <circle cx={cx} cy={cy} r="320" stroke={stroke} strokeWidth="0.5" />
      <circle cx={cx} cy={cy} r="200" stroke={stroke} strokeWidth="0.5" />
      <circle cx={cx} cy={cy} r="100" stroke={stroke} strokeWidth="1" />
      <circle cx={cx} cy={cy} r="40" stroke={stroke} strokeWidth="1.5" />
      <g transform={`translate(${cx},${cy})`}>
        {Array.from({ length: rays }).map((_, i) => (
          <g key={i} transform={`rotate(${i * step})`}>
            <line
              x1="0"
              y1="-100"
              x2="0"
              y2="-320"
              stroke={stroke}
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>
      <g transform={`translate(${cx},${cy})`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 45})`}>
            <path
              d="M 0,-40 Q 20,-20 0,0 Q -20,20 0,40"
              stroke={stroke}
              strokeWidth="0.8"
              opacity="0.5"
              fill="none"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
