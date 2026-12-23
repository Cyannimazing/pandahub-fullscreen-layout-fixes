"use client";

export default function ArrowSparkline({ className = "h-11 w-full", stroke = "#48A3FE", fill = "#EAF4FF" }) {
  return (
    <svg viewBox="0 0 260 46" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M4 40 C 72 36, 152 24, 246 10 L 246 42 L 4 42 Z"
        fill={fill}
        opacity="0.72"
      />
      <path
        data-draw-line
        d="M4 40 C 72 36, 152 24, 248 9"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        data-draw-line
        d="M236 6 L250 9 L242 20"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
