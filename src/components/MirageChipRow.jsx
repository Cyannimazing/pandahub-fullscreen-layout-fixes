"use client";

import { useEffect, useRef, useState } from "react";

const FADE_MAP = {
  white: { r: 255, g: 255, b: 255 },
  panel: { r: 242, g: 245, b: 249 },
  dark: { r: 24, g: 29, b: 39 },
};

function makeStops({ r, g, b }, dir) {
  return `linear-gradient(${dir}, rgba(${r},${g},${b},0) 0%, rgba(${r},${g},${b},0.08) 22%, rgba(${r},${g},${b},0.34) 48%, rgba(${r},${g},${b},0.72) 72%, rgba(${r},${g},${b},0.94) 88%, rgba(${r},${g},${b},1) 100%)`;
}

/**
 * Truly interactive single-row sideways-scrolling chip strip with 6-stop Optical Mirage Fade:
 * - Desktop mouse click-and-drag scrolling (cursor-grab / cursor-grabbing, never swallows normal clicks)
 * - Desktop mouse-wheel vertical-to-horizontal scroll when hovering overflowing chips
 * - Native mobile/trackpad touch swipe
 * - Dynamic left & right edge fades that automatically vanish when scrolled all the way to either end
 */
export default function MirageChipRow({
  children,
  bg = "white",
  className = "",
  trackClassName = "gap-2",
}) {
  const scrollerRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [dragging, setDragging] = useState(false);

  const color = FADE_MAP[bg] || FADE_MAP.white;

  function syncEdges() {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(maxScroll - el.scrollLeft > 4);
  }

  useEffect(() => {
    syncEdges();
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(syncEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children]);

  function onMouseDown(e) {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    dragRef.current = {
      active: true,
      startX: e.pageX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
  }

  function onMouseMove(e) {
    const d = dragRef.current;
    const el = scrollerRef.current;
    if (!d.active || !el) return;
    const dx = e.pageX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;
    if (d.moved) {
      e.preventDefault();
      el.scrollLeft = d.startScroll - dx;
      syncEdges();
    }
  }

  function endDrag() {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
  }

  function onClickCapture(e) {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  }

  function onWheel(e) {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const next = el.scrollLeft + e.deltaY;
      const max = el.scrollWidth - el.clientWidth;
      if ((e.deltaY > 0 && el.scrollLeft < max - 1) || (e.deltaY < 0 && el.scrollLeft > 1)) {
        e.preventDefault();
        el.scrollLeft = Math.max(0, Math.min(max, next));
        syncEdges();
      }
    }
  }

  return (
    <div className={`relative max-w-full ${className}`}>
      <div
        ref={scrollerRef}
        onScroll={syncEdges}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onClickCapture={onClickCapture}
        onWheel={onWheel}
        className={`no-scrollbar flex flex-nowrap items-center overflow-x-auto select-none ${
          canLeft || canRight ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
        } ${canRight ? "pr-8" : ""} ${trackClassName}`}
      >
        {children}
      </div>

      {canLeft && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 transition-opacity duration-200"
          style={{ background: makeStops(color, "to left") }}
        />
      )}

      {canRight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 transition-opacity duration-200"
          style={{ background: makeStops(color, "to right") }}
        />
      )}
    </div>
  );
}
