"use client";

export default function ArrowSparkline({ className = "h-10 w-32", stroke = "#48A3FE", fill = "#EAF4FF" }) {
  return (
    <svg viewBox="0 0 140 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 38 C 36 34, 72 24, 126 11 L 126 40 L 4 40 Z"
        fill={fill}
        opacity="0.72"
      />
      <path
        data-draw-line
        d="M4 38 C 36 34, 72 24, 128 10"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        data-draw-line
        d="M119 8 L130 9 L126 20"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
