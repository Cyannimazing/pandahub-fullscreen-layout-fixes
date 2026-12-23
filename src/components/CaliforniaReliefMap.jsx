"use client";

import { CALIFORNIA_CITIES } from "@/content/pages.mjs";

export default function CaliforniaReliefMap({ selectedId, onSelect, compact = false }) {
  const active = CALIFORNIA_CITIES.find((c) => c.id === selectedId) || CALIFORNIA_CITIES[4];

  return (
    <div
      className={`relative overflow-hidden rounded-[16px] border border-panda-line bg-[#D4EBFE] ${
        compact ? "h-[280px]" : "h-[380px] lg:h-[428px]"
      }`}
    >
      {/* Clean editorial vector topographic relief of California */}
      <svg
        viewBox="0 0 560 440"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-label="Interactive California mobile car detailing coverage map"
      >
        <rect width="560" height="440" fill="#D4EBFE" />
        {/* Surrounding land */}
        <path
          d="M225 0 L560 0 L560 440 L375 440 L345 385 L312 350 L270 302 L232 238 L205 182 L182 120 L195 48 Z"
          fill="#F2EFE7"
        />
        {/* California polygon */}
        <path
          d="M188 18 L314 18 L314 146 L468 340 L452 382 L416 406 L362 406 L325 352 L288 320 L236 286 L205 224 L182 178 L168 118 L175 62 Z"
          fill="#E3ECDC"
          stroke="#7FA385"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Sierra & Central Valley subtle relief */}
        <path
          d="M214 55 Q248 112 272 178 Q308 242 356 308 Q386 346 410 385"
          stroke="#B7CEB5"
          strokeWidth="20"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M276 62 Q314 134 366 226 Q408 290 434 344"
          stroke="#C9D7BE"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* I-5 / Coastal corridor dashed route */}
        <path
          d="M252 106 L146 164 L182 216 L278 232 L286 318 L348 398"
          stroke="#48A3FE"
          strokeWidth="1.75"
          strokeDasharray="5 5"
          opacity="0.6"
        />
      </svg>

      {/* Top-right floating live booking card */}
      <div className="pointer-events-none absolute right-3 top-3 max-w-[235px] rounded-[12px] border border-panda-line bg-white/95 px-3 py-2 shadow-sm backdrop-blur">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-panda-green" />
          <span className="text-[11.5px] font-medium text-panda-ink">
            {active.name}: {active.pros} Certified Pros
          </span>
        </div>
        <p className="mt-0.5 text-[11px] leading-[1.35] text-panda-muted">
          {active.recent}
        </p>
      </div>

      {/* Clickable California City Pins */}
      {CALIFORNIA_CITIES.map((city) => {
        const isSelected = city.id === active.id;
        return (
          <button
            key={city.id}
            type="button"
            onClick={() => onSelect(city.id)}
            style={{ left: `${city.rx}%`, top: `${city.ry}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-all duration-200 ${
              isSelected
                ? "z-20 scale-105 border-panda-blue bg-[#181D27] text-white shadow-[0_6px_18px_rgba(24,29,39,0.28)]"
                : "z-10 border-panda-line2 bg-white/95 text-panda-ink shadow-sm hover:border-panda-blue hover:bg-panda-blue50"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isSelected ? "bg-panda-blue" : "bg-panda-green"
              }`}
            />
            <span className="whitespace-nowrap">{city.name}</span>
            <span
              className={`font-mono text-[10px] font-medium ${
                isSelected ? "text-panda-blue100" : "text-panda-blueInk"
              }`}
            >
              {city.pros}
            </span>
          </button>
        );
      })}

      {/* Bottom-left selected city quick summary strip */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-panda-line bg-white/95 px-3.5 py-2 text-[12px] shadow-sm backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="font-medium text-panda-ink">{active.name}, CA</span>
          <span className="text-panda-line2">|</span>
          <span className="text-panda-ink2">Median ${active.median}</span>
          <span className="hidden text-panda-line2 sm:inline">|</span>
          <span className="hidden text-panda-green sm:inline">Next slot {active.slot}</span>
        </div>
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-panda-blueInk">
          {active.rating} stars ({active.reviews})
        </span>
      </div>
    </div>
  );
}
