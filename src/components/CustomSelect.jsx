"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export default function CustomSelect({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    function onPointerDown(e) {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className={`flex w-full items-center justify-between gap-2 rounded-[10px] border px-3 py-2 text-left transition ${
          open
            ? "border-panda-blue bg-white ring-2 ring-panda-blue100"
            : "border-panda-line bg-panda-panel hover:border-panda-line2"
        }`}
      >
        <div className="min-w-0">
          <span className="block font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
            {label}
          </span>
          <span className="mt-0.5 block truncate text-[13.5px] font-medium text-panda-ink">
            {value}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-panda-muted transition-transform duration-200 ${
            open ? "rotate-180 text-panda-blueInk" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="animate-tooltip absolute left-0 right-0 top-[calc(100%+6px)] z-40 rounded-[14px] border border-panda-line2 bg-white p-1.5 shadow-[0_14px_34px_rgba(17,19,23,0.14)]"
        >
          {options.map((opt) => {
            const active = opt === value;
            return (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-[9px] px-3 py-2 text-left text-[13px] transition ${
                  active
                    ? "bg-panda-blue50 font-medium text-panda-blueInk"
                    : "font-normal text-panda-ink hover:bg-panda-panel"
                }`}
              >
                <span className="truncate">{opt}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-panda-blueInk" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
