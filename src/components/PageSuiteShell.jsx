"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { CheckCircle2, ChevronDown, ExternalLink, Monitor, Smartphone, Tablet } from "lucide-react";
import { FULLSCREEN_FIX_AUDIT, PAGE_TABS, VIEWPORT_MODES } from "@/content/pages.mjs";
import Header from "./Header";
import Footer from "./Footer";
import HomeView from "./HomeView";
import { CityView, StateView } from "./StateCityViews";
import { AboutView, BlogHubView, BlogPostView, ContactView } from "./BlogAboutContactViews";

export default function PageSuiteShell() {
  const [activePage, setActivePage] = useState("state");
  const [device, setDevice] = useState("full");
  const [auditOpen, setAuditOpen] = useState(false);

  const stageRef = useRef(null);

  const pageMeta = PAGE_TABS.find((p) => p.id === activePage) || PAGE_TABS[0];
  const vpMeta = VIEWPORT_MODES.find((v) => v.id === device) || VIEWPORT_MODES[0];

  // Smooth page transition choreography on tab switch
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    gsap.fromTo(
      el,
      { opacity: 0.78, y: 8 },
      { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", overwrite: true }
    );
  }, [activePage, device]);

  function renderPage() {
    switch (activePage) {
      case "home":
        return <HomeView device={device} />;
      case "state":
        return <StateView device={device} />;
      case "city":
        return <CityView device={device} />;
      case "blog":
        return <BlogHubView device={device} />;
      case "blog-post":
        return <BlogPostView device={device} />;
      case "about":
        return <AboutView device={device} />;
      case "contact":
        return <ContactView device={device} />;
      default:
        return <StateView device={device} />;
    }
  }

  const isFramed = device !== "full";

  return (
    <div className="min-h-screen bg-[#EEF2F7]">
      {/* CENTERED PROTOTYPE SWITCHER BAR (Fixes Koray's left-pinned shell completely!) */}
      <div className="sticky top-0 z-50 border-b border-white/10 bg-[#181D27] text-white shadow-sm">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 xl:px-0">
          {/* Left: Page Type Switcher with clean horizontal swipe */}
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="shrink-0 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blue100">
              Panda Hub Page Types
            </span>
            <span className="text-white/25">|</span>
            {PAGE_TABS.map((tab) => {
              const active = tab.id === activePage;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePage(tab.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-medium transition ${
                    active
                      ? "bg-panda-blue text-white shadow-xs"
                      : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Right: Centered Viewport Preview Switcher */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
              {VIEWPORT_MODES.map((m) => {
                const active = m.id === device;
                const Icon =
                  m.id === "mobile" ? Smartphone : m.id === "tablet" ? Tablet : Monitor;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDevice(m.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition ${
                      active
                        ? "bg-white text-[#181D27]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sub-bar: Target Path + Live pandahub.com Comparison Link + 0:56 Audit Toggle */}
        <div className="border-t border-white/10 bg-[#1F2633]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11.5px] sm:px-6 xl:px-0">
            <div className="flex flex-wrap items-center gap-2 text-white/80">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-panda-greenTint">
                <CheckCircle2 className="h-3.5 w-3.5" /> Fixed ({vpMeta.widthLabel})
              </span>
              <span className="text-white/30">|</span>
              <span>{pageMeta.fixNote}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAuditOpen((p) => !p)}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-panda-blue100 hover:text-white"
              >
                0:56 Fix Audit
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${auditOpen ? "rotate-180" : ""}`} />
              </button>
              <a
                href={pageMeta.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white transition hover:bg-panda-blue"
              >
                Compare Live pandahub.com <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Collapsible 0:56 Full-Screen Discrepancy Audit Drawer */}
        {auditOpen && (
          <div className="border-t border-white/10 bg-[#141923]">
            <div className="mx-auto max-w-[1280px] px-4 py-4 sm:px-6 xl:px-0">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {FULLSCREEN_FIX_AUDIT.map((row) => (
                  <div
                    key={row.area}
                    className="rounded-[12px] border border-white/10 bg-white/5 p-3"
                  >
                    <div className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blue100">
                      {row.area}
                    </div>
                    <p className="mt-1 text-[11.5px] text-rose-300">Before: {row.before}</p>
                    <p className="mt-1 text-[11.5px] text-emerald-300">Fixed: {row.after}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CENTERED VIEWPORT STAGE (Zero left-pinning on Mobile, Tablet, Desktop, or 1920px+!) */}
      <div className={isFramed ? "px-3 py-6 sm:px-6" : ""}>
        <div
          style={{ maxWidth: vpMeta.maxWidth }}
          className={`mx-auto bg-white transition-all duration-300 ${
            isFramed
              ? "overflow-hidden rounded-[20px] border border-panda-line2 shadow-[0_18px_50px_rgba(17,19,23,0.14)]"
              : "w-full"
          }`}
        >
          {/* Official Live pandahub.com Header (Non-overlapping inside switcher shell!) */}
          <Header embedded forceMobile={device === "mobile"} />

          {/* Active Page Stage */}
          <main ref={stageRef}>{renderPage()}</main>

          {/* Official Live pandahub.com 25-Link Footer (Zero Built by Cyril AI!) */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
