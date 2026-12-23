"use client";

import { useState } from "react";
import { ArrowRight, Calendar, Check, CheckCircle2, Clock, Inbox, MessageSquare, PlusCircle, Search, ShieldCheck, Truck, XCircle, Zap } from "lucide-react";
import {
  ABOUT_DATA,
  BLOG_CLUSTERS,
  BLOG_POST_TEMPLATES,
  BLOG_POSTS_GRID,
  BLOG_QUICK_ANSWERS,
  CONTACT_DATA,
} from "@/content/pages.mjs";
import ArrowSparkline from "./ArrowSparkline";

function getPad(device) {
  if (device === "mobile") return "px-4";
  if (device === "tablet") return "px-6";
  if (device === "desktop") return "px-10";
  return "px-5 sm:px-8 xl:px-0";
}

export function BlogHubView({ device = "full" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";

  const [clusterId, setClusterId] = useState("interior");
  const [query, setQuery] = useState("");

  const activeCluster = BLOG_CLUSTERS.find((c) => c.id === clusterId) || BLOG_CLUSTERS[0];
  const matchedAnswers = BLOG_QUICK_ANSWERS.filter(
    (item) =>
      !query.trim() ||
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-panda-panel py-8 lg:py-10">
      <div className={`mx-auto max-w-[1280px] ${getPad(device)}`}>
        {/* FIXED FULL-WIDTH 1280PX TOPICAL MAP EXPLORER (De-boxed clean canvas matching Figma!) */}
        <div>
          <div className={`flex justify-between gap-4 ${isMob || isTab ? "flex-col items-stretch" : "flex-col lg:flex-row lg:items-end"}`}>
            <div>
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                Car Care & Detailing Topical Map (Full 1280px Scale)
              </span>
              <h1
                className={`mt-1.5 font-normal tracking-[-0.02em] text-panda-ink ${
                  isMob ? "text-[26px] leading-[1.18]" : "text-[36px] leading-[1.14]"
                }`}
              >
                Explore 140+ Verified Detailing Guides by Topic
              </h1>
            </div>

            {/* Ask Pandahub Quick Filter */}
            <div className={`flex w-full items-center gap-2 rounded-[12px] border border-panda-line2 bg-panda-panel px-3.5 py-2.5 ${isMob || isTab ? "" : "lg:w-[360px]"}`}>
              <Search className="h-4 w-4 text-panda-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask Pandahub (e.g. ceramic, seats, cost)..."
                className="w-full bg-transparent text-[13px] text-panda-ink placeholder:text-panda-muted focus:outline-none"
              />
            </div>
          </div>

          {/* 4-Column Full-Width Topic Tree Clusters */}
          <div data-reveal-grid className={`mt-6 grid gap-3.5 ${isMob ? "grid-cols-1" : isTab ? "grid-cols-2" : "grid-cols-4"}`}>
            {BLOG_CLUSTERS.map((cl) => {
              const active = cl.id === clusterId;
              return (
                <button
                  key={cl.id}
                  type="button"
                  onClick={() => setClusterId(cl.id)}
                  className={`rounded-[14px] border p-4 text-left transition ${
                    active
                      ? "border-panda-blue bg-panda-blue50 shadow-xs"
                      : "border-panda-line bg-panda-panel hover:border-panda-blue100 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15.5px] font-medium text-panda-ink">{cl.title}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase ${
                        active
                          ? "bg-panda-blue text-white"
                          : "border border-panda-line bg-white text-panda-blueInk"
                      }`}
                    >
                      {cl.count}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-[1.5] text-panda-ink2">{cl.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Expanded Subgroup Drill-Down spanning full 1280px container */}
          <div className="mt-4 rounded-[14px] border border-panda-blue100 bg-panda-blue50/45 p-4">
            <div className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
              Active Cluster: {activeCluster.title} | Internal Link Tree
            </div>
            <div className={`mt-3 grid gap-2.5 ${isMob ? "grid-cols-1" : "grid-cols-2"}`}>
              {activeCluster.subtopics.map((sub) => (
                <a
                  key={sub.title}
                  href="https://www.pandahub.com/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-[10px] border border-panda-line bg-white px-3.5 py-2.5 transition hover:border-panda-blue"
                >
                  <span className="text-[13.5px] font-medium text-panda-ink">{sub.title}</span>
                  <span className="shrink-0 font-mono text-[10.5px] text-panda-muted">
                    {sub.time} | {sub.reads}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Column Editorial Guide Cards with real detailing photography (Clickable!) */}
        <div data-reveal-grid className={`mt-7 grid gap-4 ${isMob ? "grid-cols-1" : isTab ? "grid-cols-2" : "grid-cols-4"}`}>
          {BLOG_POSTS_GRID.map((post) => (
            <a
              key={post.title}
              href="https://www.pandahub.com/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="card-lift group flex flex-col overflow-hidden rounded-[16px] border border-panda-line bg-white"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-[146px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                    {post.tag}
                  </span>
                  <h2 className="mt-1.5 text-[15.5px] font-medium leading-snug text-panda-ink transition group-hover:text-panda-blueInk">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 text-justify text-[12.5px] leading-[1.55] text-panda-ink2">
                    {post.desc}
                  </p>
                </div>
                <div className="mt-3 border-t border-panda-line pt-2.5 font-mono text-[10.5px] text-panda-muted">
                  {post.meta}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Answers in 1 Line */}
        <div className="mt-7 rounded-[18px] border border-panda-line bg-white p-5 sm:p-6">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
            QUICK ANSWERS
          </span>
          <h2 className="mt-1 text-[24px] font-normal text-panda-ink">Answers in 1 Line</h2>
          <div className={`mt-4 grid gap-3.5 ${isMob ? "grid-cols-1" : "grid-cols-2"}`}>
            {matchedAnswers.map((item) => (
              <div
                key={item.q}
                className="rounded-[12px] border border-panda-line bg-panda-panel p-4"
              >
                <div className="text-[14.5px] font-medium text-panda-ink">{item.q}</div>
                <p className="mt-1 text-justify text-[13px] leading-[1.55] text-panda-ink2">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogPostView({ device = "full" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";

  const [tplId, setTplId] = useState("how-to");
  const [matTab, setMatTab] = useState("cloth");
  const [checked, setChecked] = useState({ 0: true, 1: true });

  const tpl = BLOG_POST_TEMPLATES[tplId] || BLOG_POST_TEMPLATES["how-to"];
  const steps = tpl.plans[matTab] || tpl.plans.cloth;
  const doneCount = steps.filter((_, idx) => checked[`${tplId}-${matTab}-${idx}`] ?? (idx < 2 && tplId === "how-to" && matTab === "cloth")).length;

  function toggleStep(idx) {
    const key = `${tplId}-${matTab}-${idx}`;
    const current = checked[key] ?? (idx < 2 && tplId === "how-to" && matTab === "cloth");
    setChecked((prev) => ({ ...prev, [key]: !current }));
  }

  return (
    <div className="bg-white py-8 lg:py-10">
      <div className={`mx-auto max-w-[1280px] ${getPad(device)}`}>
        {/* ATF Template Type Selector */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-muted">
            Switch Blog Post Above-the-Fold Template
          </span>
          <div className="relative max-w-full">
            <div
              className={
                isMob
                  ? "no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pr-12"
                  : "flex flex-wrap gap-1.5"
              }
            >
              {[
                ["how-to", "How-To Guide"],
                ["comparison", "Comparison: Ceramic vs Wax"],
                ["cost", "Cost Guide"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTplId(id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium transition ${
                    tplId === id
                      ? "bg-[#181D27] text-white"
                      : "border border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {isMob && (
              <div className="mirage-fade-white pointer-events-none absolute inset-y-0 right-0 w-12" />
            )}
          </div>
        </div>

        {/* Centered 1280px Dark Editorial ATF Hero */}
        <div className={`rounded-[22px] bg-[#181D27] text-white shadow-[0_14px_38px_rgba(17,19,23,0.18)] ${isMob ? "p-4" : "p-5 sm:p-8"}`}>
          <div className={`grid gap-7 ${isMob || isTab ? "grid-cols-1" : "grid-cols-12 items-stretch"}`}>
            {/* Left Editorial Summary */}
            <div className={`flex flex-col justify-between gap-5 ${isMob || isTab ? "" : "col-span-7"}`}>
              <div data-hero-copy>
              <div
                className={
                  isMob
                    ? "no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pr-8"
                    : "flex flex-wrap items-center gap-2"
                }
              >
                <span className="shrink-0 whitespace-nowrap rounded-full bg-panda-blue px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
                  {tpl.badge}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blue100">
                  <ShieldCheck className="h-3.5 w-3.5" /> Fact-checked by Panda Hub Pro
                </span>
              </div>

              <h1
                className={`mt-3.5 font-normal tracking-[-0.02em] text-white ${
                  isMob ? "text-[26px] leading-[1.18]" : "text-[40px] leading-[1.12]"
                }`}
              >
                {tpl.title}
              </h1>

              <div className="mt-4 rounded-[14px] border border-white/10 bg-white/5 p-4">
                <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blue100">
                  Short Answer
                </div>
                <p className="mt-1.5 text-justify text-[14px] leading-[1.64] text-white/90">
                  {tpl.shortAnswer}
                </p>
              </div>
              </div>

              <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/parham-portrait.jpg"
                  alt="Panda Hub Certified Reviewer"
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-panda-blue/50"
                />
                <div>
                  <div className="text-[13px] font-medium text-white">
                    By Panda Hub Editorial | Reviewed by Marco R., Certified Pro
                  </div>
                  <div className="text-[11.5px] text-panda-blue100">7 min read | Updated Dec 2026</div>
                </div>
              </div>

              <div
                className={
                  isMob
                    ? "no-scrollbar mt-3.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto pr-8"
                    : "mt-3.5 flex flex-wrap items-center gap-1.5"
                }
              >
                <span className="shrink-0 whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blue100">
                  You need
                </span>
                {["Vacuum", "Upholstery cleaner", "Stiff brush", "Wet vac", "Microfiber towels"].map((tool) => (
                  <span
                    key={tool}
                    className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11.5px] text-white/90"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className={`mt-4 grid gap-2.5 ${isMob ? "grid-cols-2" : "grid-cols-4"}`}>
                {tpl.specs.map((sp) => (
                  <div
                    key={sp.k}
                    className="rounded-[12px] border border-white/10 bg-white/5 px-3 py-2.5"
                  >
                    <div className="font-mono text-[9.5px] uppercase tracking-wider text-panda-blue100">
                      {sp.k}
                    </div>
                    <div className="mt-0.5 text-[13.5px] font-medium text-white">{sp.v}</div>
                  </div>
                ))}
              </div>
              </div>
            </div>

            {/* Right White Interactive Checklist Card */}
            <div data-hero-card className={isMob || isTab ? "" : "col-span-5"}>
              <div className="rounded-[18px] bg-white p-5 text-panda-ink shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                      Interactive Plan
                    </div>
                    <h2 className="text-[17px] font-medium text-panda-ink">
                      {tplId === "how-to"
                        ? "Your seat cleaning plan"
                        : tplId === "comparison"
                        ? "Decision checklist"
                        : "Pricing estimator steps"}
                    </h2>
                  </div>
                  <span className="rounded-full bg-panda-blue50 px-2.5 py-1 font-mono text-[11px] font-medium text-panda-blueInk">
                    {doneCount}/{steps.length}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-[10px] bg-panda-panel p-1">
                  {[
                    ["cloth", tplId === "how-to" ? "Cloth seats" : "Quick decision"],
                    ["leather", tplId === "how-to" ? "Leather seats" : "Pro breakdown"],
                  ].map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMatTab(id)}
                      className={`rounded-[8px] py-1.5 text-[12.5px] font-medium transition ${
                        matTab === id
                          ? "bg-white text-panda-ink shadow-xs"
                          : "text-panda-muted hover:text-panda-ink"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div className="mt-3 space-y-2">
                  {steps.map((st, idx) => {
                    const key = `${tplId}-${matTab}-${idx}`;
                    const isDone = checked[key] ?? (idx < 2 && tplId === "how-to" && matTab === "cloth");
                    return (
                      <button
                        key={st.title}
                        type="button"
                        onClick={() => toggleStep(idx)}
                        className={`flex w-full items-start justify-between gap-3 rounded-[10px] border px-3 py-2.5 text-left transition ${
                          isDone
                            ? "border-panda-blue100 bg-panda-blue50/70"
                            : "border-panda-line bg-panda-panel hover:border-panda-blue100"
                        }`}
                      >
                        <div>
                          <div className="text-[13px] font-medium text-panda-ink">
                            {idx + 1}. {st.title}
                          </div>
                          <div className="mt-0.5 text-[11.5px] text-panda-muted">{st.desc}</div>
                        </div>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border ${
                            isDone
                              ? "border-panda-blue bg-panda-blue text-white"
                              : "border-panda-line2 bg-white"
                          }`}
                        >
                          {isDone && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <a
                  href="https://www.pandahub.com/book"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-between rounded-[12px] bg-[#181D27] px-4 py-3 text-white transition hover:bg-[#232A38]"
                >
                  <div>
                    <div className="font-mono text-[9.5px] uppercase tracking-wider text-panda-blue100">
                      Rather have a pro do it?
                    </div>
                    <div className="text-[13px] font-medium">Interior detail from $99 at your door</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-panda-blue" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutView({ device = "full" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";

  const [viewMode, setViewMode] = useState("table");
  const [selectedCity, setSelectedCity] = useState(ABOUT_DATA.cities[0].city);
  const cityObj = ABOUT_DATA.cities.find((c) => c.city === selectedCity) || ABOUT_DATA.cities[0];

  return (
    <div className="bg-panda-panel py-8 lg:py-10">
      <div className={`mx-auto max-w-[1280px] ${getPad(device)}`}>
        {/* FIXED FULL-SCREEN LIVE NETWORK PANEL (Zero sm:flex-row leak on Mobile 390px!) */}
        <div className={`rounded-[22px] bg-[#181D27] text-white shadow-[0_14px_38px_rgba(17,19,23,0.16)] ${isMob ? "p-4" : "p-5 sm:p-8"}`}>
          <div className={`flex justify-between gap-4 ${isMob || isTab ? "flex-col items-start" : "flex-col sm:flex-row sm:items-end"}`}>
            <div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-greenTint">
                <span className="h-2 w-2 rounded-full bg-panda-green" /> Live | Updated just now
              </span>
              <h1
                className={`mt-2.5 font-normal tracking-[-0.02em] text-white ${
                  isMob ? "text-[26px] leading-[1.18]" : "text-[38px] leading-[1.14]"
                }`}
              >
                1,025 pros online across 46 cities
              </h1>
              <p className="mt-1.5 max-w-[640px] text-[14px] text-panda-blue100">
                Every covered neighborhood connects directly to Panda Hub Certified mobile detailers
                with real-time dispatch and verified arrival metrics.
              </p>
            </div>

            <div className="flex shrink-0 gap-1.5">
              {["table", "list"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMode(m)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium capitalize transition ${
                    viewMode === m
                      ? "bg-panda-blue text-white"
                      : "border border-white/15 bg-white/5 text-panda-blue100 hover:bg-white/10"
                  }`}
                >
                  {m} view
                </button>
              ))}
            </div>
          </div>

          {/* 4 Live KPI Cards with distinct authentic micro-visuals matching Figma */}
          <div data-reveal-grid className={`mt-6 grid gap-3.5 ${isMob ? "grid-cols-1" : isTab ? "grid-cols-2" : "grid-cols-4"}`}>
            {ABOUT_DATA.liveStats.map((st, idx) => (
              <div
                key={st.label}
                className="flex flex-col justify-between rounded-[14px] border border-white/10 bg-white/5 p-4"
              >
                <div>
                  <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blue100">
                    {st.label}
                  </div>
                  <div className="mt-1.5 text-[28px] font-light text-white">{st.value}</div>
                  <div className="mt-0.5 text-[12px] text-white/70">{st.sub}</div>
                </div>
                {idx === 0 && (
                  <ArrowSparkline className="mt-3 h-8 w-full" stroke="#48A3FE" fill="#1667C2" />
                )}
                {idx === 1 && (
                  <div data-bar-chart className="mt-3 flex h-8 items-end gap-1.5">
                    {[38, 52, 46, 68, 60, 82, 74, 100].map((h, i) => (
                      <span
                        key={i}
                        data-bar-col
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-[3px] bg-panda-blue/80"
                      />
                    ))}
                  </div>
                )}
                {idx === 2 && (
                  <div className="mt-3 pt-2">
                    <div className="relative h-2 w-full rounded-full bg-white/15">
                      <div className="h-2 w-[60%] rounded-full bg-panda-green" />
                      <span className="absolute left-[60%] top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-panda-blue bg-white" />
                    </div>
                  </div>
                )}
                {idx === 3 && (
                  <div className="mt-3 flex items-center gap-1 text-panda-amber">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <svg key={n} className={`h-4 w-4 ${n === 5 ? "opacity-80" : ""}`} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1L12 2z" />
                      </svg>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* City Live Data Explorer */}
          <div className="mt-6 rounded-[16px] border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-panda-blue100">
                Inspect Live Metro Activity ({cityObj.city})
              </span>
              <div
                className={
                  isMob
                    ? "no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pr-8"
                    : "flex flex-wrap gap-1.5"
                }
              >
                {ABOUT_DATA.cities.map((c) => (
                  <button
                    key={c.city}
                    type="button"
                    onClick={() => setSelectedCity(c.city)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[11.5px] font-medium transition ${
                      selectedCity === c.city
                        ? "bg-white text-[#181D27]"
                        : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {c.city}
                  </button>
                ))}
              </div>
            </div>

            <div className={`mt-4 grid gap-3 ${isMob ? "grid-cols-2" : "grid-cols-4"}`}>
              {[
                ["Certified Pros", `${cityObj.pros}`],
                ["Bookings Today", `${cityObj.bookingsToday}`],
                ["Median Arrival", cityObj.arrival],
                ["Top Demand", cityObj.topService],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[10px] bg-white/5 px-3 py-2.5">
                  <div className="font-mono text-[9.5px] uppercase text-panda-blue100">{k}</div>
                  <div className="mt-0.5 text-[15px] font-medium text-white">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Step How Panda Hub Works */}
        <div className={`mt-7 grid gap-4 ${isMob ? "grid-cols-1" : "grid-cols-3"}`}>
          {ABOUT_DATA.steps.map((st) => (
            <div key={st.num} className="rounded-[16px] border border-panda-line bg-white p-5">
              <span className="rounded-full bg-panda-blue50 px-2.5 py-1 font-mono text-[10px] font-medium uppercase text-panda-blueInk">
                {st.num}
              </span>
              <h2 className="mt-3 text-[16.5px] font-medium text-panda-ink">{st.title}</h2>
              <p className="mt-1.5 text-justify text-[13.5px] leading-[1.6] text-panda-ink2">
                {st.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Wikipedia-Style Structured Company Profile */}
        <div className="mt-7 rounded-[18px] border border-panda-line bg-white p-5 sm:p-6">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
            VERIFIED COMPANY PROFILE & EDITORIAL STANDARDS
          </span>
          <h2 className="mt-1 text-[22px] font-normal text-panda-ink">About Panda Hub</h2>
          <div className="mt-4 divide-y divide-panda-line">
            {ABOUT_DATA.companyProfile.map((row) => (
              <div
                key={row.k}
                className={`flex gap-1 py-3 ${isMob ? "flex-col items-start" : "flex-col sm:flex-row sm:items-center sm:justify-between"}`}
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-panda-muted">
                  {row.k}
                </span>
                <span className="text-[13.5px] text-panda-ink">{row.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactView({ device = "full" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";

  const [topicId, setTopicId] = useState("booking");
  const [bookingRef, setBookingRef] = useState("");
  const [routeResult, setRouteResult] = useState("");
  const [selectedHour, setSelectedHour] = useState("10");

  const topic = CONTACT_DATA.topics.find((t) => t.id === topicId) || CONTACT_DATA.topics[0];
  const hourObj = CONTACT_DATA.hourlyReply.find((h) => h.hr === selectedHour) || CONTACT_DATA.hourlyReply[2];

  function handleLookup(e) {
    e.preventDefault();
    const cleaned = bookingRef.trim().toUpperCase() || "PH-402819";
    setRouteResult(`Routed ${cleaned} directly to ${topic.team} (${topic.eta} target reply).`);
  }

  return (
    <div className="bg-white py-8 lg:py-10">
      <div className={`mx-auto max-w-[1280px] ${getPad(device)}`}>
        {/* FIXED TOP STATUS PILLS (Single-row Mirage Fade on Mobile!) */}
        <div className="relative">
          <div
            className={
              isMob
                ? "no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pr-14"
                : "flex flex-wrap items-center gap-2"
            }
          >
            <span className="shrink-0 whitespace-nowrap rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-green">
              Replies in under 2 h
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-panda-blue50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-blueInk">
              78% solved on first reply
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-panda-line bg-panda-panel px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-ink2">
              Mon to Sat 08:00 - 20:00 | Real support team
            </span>
          </div>
          {isMob && (
            <div className="mirage-fade-white pointer-events-none absolute inset-y-0 right-0 w-14" />
          )}
        </div>

        <div className="mt-5">
          <h1
            className={`font-normal tracking-[-0.02em] text-panda-ink ${
              isMob ? "text-[28px] leading-[1.16]" : "text-[42px] leading-[1.12]"
            }`}
          >
            Contact Panda Hub
          </h1>
          <p className="mt-2 flex items-center gap-2 text-[14px] text-panda-ink2">
            <span className="h-2 w-2 rounded-full bg-panda-green" />
            12 agents online across booking, billing, and quality support. Last reply sent 40
            seconds ago.
          </p>
        </div>

        <div className={`mt-5 grid gap-7 ${isMob || isTab ? "grid-cols-1" : "grid-cols-12 items-stretch"}`}>
          {/* Left: Fastest Route Interactive Selector (Flush equal height with Right card!) */}
          <div className={`flex flex-col ${isMob || isTab ? "" : "col-span-7"}`}>
            <div className="flex flex-1 flex-col justify-between rounded-[18px] border border-panda-line bg-panda-panel p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                  Fastest Route | What is your question about?
                </span>
                <span className="font-mono text-[10.5px] font-medium text-panda-green">
                  ETA: {topic.eta}
                </span>
              </div>

              {/* Topic Selector Pills (Single-row Mirage Fade on Mobile!) */}
              <div className="relative mt-3">
                <div
                  className={
                    isMob
                      ? "no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-14"
                      : "flex flex-wrap gap-2"
                  }
                >
                  {CONTACT_DATA.topics.map((t) => {
                    const active = t.id === topicId;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setTopicId(t.id);
                          setRouteResult("");
                        }}
                        className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                          active
                            ? "bg-panda-blue text-white shadow-xs"
                            : "border border-panda-line bg-white text-panda-ink2 hover:border-panda-blue"
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
                {isMob && (
                  <div className="mirage-fade-panel pointer-events-none absolute inset-y-0 right-0 w-14" />
                )}
              </div>

              {/* 2x2 Clickable Icon-Anchored Quick Action Cards */}
              <div className={`mt-4 grid gap-2.5 ${isMob ? "grid-cols-1" : "grid-cols-2"}`}>
                {topic.actions.map((act, idx) => {
                  const ActIcon = [Calendar, XCircle, Truck, PlusCircle][idx % 4];
                  return (
                    <button
                      key={act.title}
                      type="button"
                      onClick={() =>
                        setRouteResult(
                          `${act.title}: ${act.note} (${act.badge}) | Handled directly by ${topic.team}.`
                        )
                      }
                      className="flex flex-col justify-between rounded-[12px] border border-panda-line bg-white p-3.5 text-left transition hover:border-panda-blue hover:bg-panda-blue50/40"
                    >
                      <div className="flex items-center gap-2 text-[13.5px] font-medium text-panda-ink">
                        <ActIcon className="h-4 w-4 shrink-0 text-panda-blueInk" />
                        <span>{act.title}</span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="text-[12px] text-panda-muted">{act.note}</span>
                        <span className="rounded-full bg-panda-greenTint px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase text-panda-green">
                          {act.badge}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Booking Reference Fast-Route Form */}
              <form onSubmit={handleLookup} className={`mt-4 flex gap-2 ${isMob ? "flex-col" : "flex-col sm:flex-row"}`}>
                <input
                  type="text"
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="Booking reference (e.g. PH-402819)"
                  className="flex-1 rounded-[10px] border border-panda-line2 bg-white px-3.5 py-2.5 font-mono text-[13px] text-panda-ink placeholder:text-panda-muted focus:border-panda-blue focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-[10px] bg-panda-blue px-5 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-[#3695F5]"
                >
                  Show my route
                </button>
              </form>

              {routeResult && (
                <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-panda-blue100 bg-panda-blue50 px-3.5 py-2.5 text-[12.5px] font-medium text-panda-blueInk">
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  {routeResult}
                </div>
              )}
            </div>
          </div>

          {/* Right: When to Write for Fastest Reply Interactive Bar Chart (Flush equal height!) */}
          <div className={`flex flex-col ${isMob || isTab ? "" : "col-span-5"}`}>
            <div className="flex flex-1 flex-col justify-between rounded-[18px] border border-panda-line bg-panda-panel p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                  When to write for the fastest reply
                </span>
                <Clock className="h-4 w-4 text-panda-muted" />
              </div>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-[34px] font-light leading-none text-panda-ink">
                  {hourObj.mins < 60
                    ? `${hourObj.mins} min`
                    : `1 h ${String(hourObj.mins - 60).padStart(2, "0")}`}
                </span>
                <span className="text-[12.5px] text-panda-ink2">{hourObj.label}</span>
              </div>

              {/* Interactive Hourly Bars with GSAP vertical rise choreography */}
              <div data-bar-chart className="mt-4 rounded-[14px] border border-panda-line bg-white p-4">
                <div className="flex h-[136px] items-end justify-between gap-1.5">
                  {CONTACT_DATA.hourlyReply.map((bar) => {
                    const active = bar.hr === selectedHour;
                    const pct = Math.round((bar.mins / 90) * 100);
                    const colorClass =
                      bar.speed === "fast"
                        ? "bg-panda-green"
                        : bar.speed === "med"
                        ? "bg-panda-blue"
                        : "bg-panda-amber";
                    return (
                      <button
                        key={bar.hr}
                        type="button"
                        onClick={() => setSelectedHour(bar.hr)}
                        title={bar.label}
                        className="group flex flex-1 flex-col items-center gap-1.5"
                      >
                        <div className="flex h-[108px] w-full items-end justify-center">
                          <div
                            data-bar-col
                            style={{ height: `${pct}%` }}
                            className={`w-full max-w-[26px] rounded-t-[6px] transition-all ${colorClass} ${
                              active
                                ? "ring-2 ring-[#181D27] ring-offset-2"
                                : "opacity-80 group-hover:opacity-100"
                            }`}
                          />
                        </div>
                        <span
                          className={`font-mono text-[10px] ${
                            active ? "font-semibold text-panda-ink" : "text-panda-muted"
                          }`}
                        >
                          {bar.hr}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-panda-line pt-2.5 text-[11px] text-panda-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-panda-green" /> Under 50 min
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-panda-blue" /> 50 to 70 min
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-panda-amber" /> Peak hour
                  </span>
                </div>
              </div>

              {/* 3 Icon-Anchored Summary Stats (1-col stack on Mobile so nothing crushes!) */}
              <div className={`mt-4 grid gap-2.5 ${isMob ? "grid-cols-1" : "grid-cols-3"}`}>
                {[
                  [Zap, "10:00", "Fastest hour (41m)"],
                  [CheckCircle2, "78%", "Solved first reply"],
                  [Inbox, "4,180", "Answered this mo."],
                ].map(([Icon, v, l]) => (
                  <div
                    key={v}
                    className="rounded-[12px] border border-panda-line bg-white px-3 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 text-[16px] font-medium text-panda-ink">
                      <Icon className="h-3.5 w-3.5 text-panda-blueInk" />
                      <span>{v}</span>
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-panda-muted">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
