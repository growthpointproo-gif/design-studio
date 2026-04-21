import React from "react";

export default function Mountains({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="mountGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4A574" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#D4A574" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mountTeal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3AA4C9" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3AA4C9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mountRuby" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C54848" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#C54848" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M 0,400 L 0,260 L 120,150 L 200,220 L 320,95 L 450,180 L 560,65 L 680,160 L 800,80 L 920,200 L 1050,120 L 1200,240 L 1200,400 Z"
        fill="url(#mountGold)"
      />
      <path
        d="M 0,400 L 0,320 L 150,240 L 280,300 L 400,220 L 520,280 L 640,200 L 780,270 L 900,220 L 1040,280 L 1200,230 L 1200,400 Z"
        fill="url(#mountTeal)"
      />
      <path
        d="M 0,400 L 0,360 L 180,320 L 360,360 L 540,320 L 720,360 L 900,320 L 1080,360 L 1200,330 L 1200,400 Z"
        fill="url(#mountRuby)"
      />
    </svg>
  );
}
