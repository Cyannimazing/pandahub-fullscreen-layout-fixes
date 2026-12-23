"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Car,
  Check,
  Cog,
  DollarSign,
  Scale,
  ShieldCheck,
  Swords,
  Wrench,
} from "lucide-react";
import { BLOG_POST_TEMPLATES, BLOG_POST_TYPES } from "@/content/pages.mjs";
import MirageChipRow from "./MirageChipRow";

const TYPE_ICONS = {
  wrench: Wrench,
  dollar: DollarSign,
  scale: Scale,
  book: BookOpen,
  vs: Swords,
  car: Car,
  cog: Cog,
};

function EngineSchematic({ layout }) {
  if (layout === "v") {
    return (
      <svg viewBox="0 0 160 84" className="h-[74px] w-[144px] shrink-0" fill="none">
        <rect width="160" height="84" rx="10" fill="#FFFFFF" stroke="#E5E8EE" />
        <g transform="rotate(-26 56 44)">
          <rect x="34" y="20" width="16" height="28" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
          <rect x="54" y="20" width="16" height="28" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
        </g>
        <g transform="rotate(26 104 44)">
          <rect x="90" y="20" width="16" height="28" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
          <rect x="110" y="20" width="16" height="28" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
        </g>
        <circle cx="80" cy="60" r="8" fill="#181D27" />
        <circle cx="80" cy="60" r="3" fill="#48A3FE" />
      </svg>
    );
  }
  if (layout === "flat") {
    return (
      <svg viewBox="0 0 160 84" className="h-[74px] w-[144px] shrink-0" fill="none">
        <rect width="160" height="84" rx="10" fill="#FFFFFF" stroke="#E5E8EE" />
        <rect x="18" y="22" width="38" height="16" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
        <rect x="18" y="46" width="38" height="16" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
        <rect x="104" y="22" width="38" height="16" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
        <rect x="104" y="46" width="38" height="16" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
        <line x1="80" y1="16" x2="80" y2="68" stroke="#181D27" strokeWidth="4" strokeLinecap="round" />
        <line x1="56" y1="30" x2="104" y2="30" stroke="#48A3FE" strokeWidth="2" />
        <line x1="56" y1="54" x2="104" y2="54" stroke="#48A3FE" strokeWidth="2" />
      </svg>
    );
  }
  if (layout === "w") {
    return (
      <svg viewBox="0 0 160 84" className="h-[74px] w-[144px] shrink-0" fill="none">
        <rect width="160" height="84" rx="10" fill="#FFFFFF" stroke="#E5E8EE" />
        <g transform="rotate(-34 44 46)"><rect x="34" y="16" width="14" height="30" rx="3" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" /></g>
        <g transform="rotate(-10 66 46)"><rect x="58" y="14" width="14" height="30" rx="3" fill="#D3E8FF" stroke="#1667C2" strokeWidth="2" /></g>
        <g transform="rotate(10 94 46)"><rect x="88" y="14" width="14" height="30" rx="3" fill="#D3E8FF" stroke="#1667C2" strokeWidth="2" /></g>
        <g transform="rotate(34 116 46)"><rect x="112" y="16" width="14" height="30" rx="3" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" /></g>
        <circle cx="80" cy="60" r="8" fill="#181D27" />
        <circle cx="80" cy="60" r="3" fill="#48A3FE" />
      </svg>
    );
  }
  if (layout === "rotary") {
    return (
      <svg viewBox="0 0 160 84" className="h-[74px] w-[144px] shrink-0" fill="none">
        <rect width="160" height="84" rx="10" fill="#FFFFFF" stroke="#E5E8EE" />
        <ellipse cx="80" cy="42" rx="44" ry="28" fill="#F2F5F9" stroke="#94A3B8" strokeWidth="2" />
        <path d="M80 18 Q106 34 102 58 Q78 68 58 58 Q54 34 80 18 Z" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2.5" />
        <circle cx="80" cy="44" r="7" fill="#181D27" />
        <circle cx="80" cy="44" r="3" fill="#48A3FE" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 84" className="h-[74px] w-[144px] shrink-0" fill="none">
      <rect width="160" height="84" rx="10" fill="#FFFFFF" stroke="#E5E8EE" />
      {[24, 54, 84, 114].map((x) => (
        <rect key={x} x={x} y="18" width="20" height="34" rx="4" fill="#EAF4FF" stroke="#1667C2" strokeWidth="2" />
      ))}
      <line x1="18" y1="60" x2="142" y2="60" stroke="#181D27" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export default function BlogPostInteractive({ device = "full" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";
  const padClass = isMob ? "px-4" : isTab ? "px-6" : device === "desktop" ? "px-10" : "px-5 sm:px-8 xl:px-0";

  // Active Blog Post ATF Type (all 7 from Koray's Artifact)
  const [tplId, setTplId] = useState("how-to");

  // 1. How-To state
  const [matTab, setMatTab] = useState("cloth");
  const [checked, setChecked] = useState({ "cloth-0": true, "cloth-1": true });

  // 2. Cost Guide state
  const [costSvcId, setCostSvcId] = useState("full");
  const [costVeh, setCostVeh] = useState("sedan");

  // 3. Comparison (Wax vs Ceramic) Verdict Finder state
  const [parked, setParked] = useState("outside");
  const [keepDur, setKeepDur] = useState("keep");

  // 4. Definition 5 Stages state
  const [stageNum, setStageNum] = useState(1);

  // 5. Brand Comparison (Toyota vs Honda) state
  const [brandTab, setBrandTab] = useState("whole");

  // 6. Car Part Diagram state
  const [partId, setPartId] = useState("front-fender");

  // 7. Engine Layout Explorer state
  const [engineId, setEngineId] = useState("inline");

  const tpl = BLOG_POST_TEMPLATES[tplId] || BLOG_POST_TEMPLATES["how-to"];
  const ActiveIcon = TYPE_ICONS[BLOG_POST_TYPES.find((t) => t.id === tplId)?.icon || "wrench"] || Wrench;

  // How-to computed
  const howToSteps = BLOG_POST_TEMPLATES["how-to"].plans[matTab];
  const doneCount = howToSteps.filter((_, i) => Boolean(checked[`${matTab}-${i}`])).length;
  function toggleStep(i) {
    const k = `${matTab}-${i}`;
    setChecked((p) => ({ ...p, [k]: !p[k] }));
  }

  // Cost computed
  const costSvc = BLOG_POST_TEMPLATES.cost.estimator.services.find((s) => s.id === costSvcId) || BLOG_POST_TEMPLATES.cost.estimator.services[0];
  const costVal = costSvc[costVeh];
  const costRangePct = Math.min(96, Math.max(8, Math.round(((costVal - costSvc.min) / (costSvc.max - costSvc.min)) * 100)));

  // Comparison computed
  const ceramicScore = (parked === "outside" ? 50 : 12) + (keepDur === "keep" ? 44 : 6);
  const verdict =
    ceramicScore >= 60
      ? {
          winner: "Ceramic coating.",
          body: "A car that stays outside or that you plan to keep 3+ years gets 2 to 5 years of UV, sap, and water protection.",
        }
      : ceramicScore >= 35
      ? {
          winner: "Either works, ceramic edges ahead.",
          body: "Garage parking slows clear-coat wear, so wax saves money short-term while ceramic eliminates 3-month reapplication.",
        }
      : {
          winner: "Carnauba wax.",
          body: "For a garage-kept car you plan to sell soon, wax delivers deep glossy shine at a fraction of ceramic cost.",
        };

  // Definition computed
  const activeStage = BLOG_POST_TEMPLATES.definition.stages.find((s) => s.num === stageNum) || BLOG_POST_TEMPLATES.definition.stages[0];

  // Brand computed
  const brandDs = BLOG_POST_TEMPLATES.brand.datasets[brandTab] || BLOG_POST_TEMPLATES.brand.datasets.whole;

  // Car Part computed
  const activePart = BLOG_POST_TEMPLATES["car-part"].parts.find((p) => p.id === partId) || BLOG_POST_TEMPLATES["car-part"].parts[3];

  // Engine computed
  const activeEngine = BLOG_POST_TEMPLATES.engine.layouts.find((e) => e.id === engineId) || BLOG_POST_TEMPLATES.engine.layouts[0];

  return (
    <div className="bg-white py-8 lg:py-10">
      <div className={`mx-auto max-w-[1280px] ${padClass}`}>
        {/* 7-TYPE BLOG POST SELECTOR (Exact Koray Artifact 2-row cards on Desktop, MirageChipRow on Tablet/Mobile!) */}
        <div className="mb-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
              Blog post type
            </span>
            <span className="text-[11.5px] text-panda-muted">
              Pick one to see its interactive above-the-fold area
            </span>
          </div>

          {isMob || isTab ? (
            <MirageChipRow bg="white" trackClassName="gap-2 py-0.5">
              {BLOG_POST_TYPES.map((item) => {
                const Icon = TYPE_ICONS[item.icon] || Wrench;
                const active = item.id === tplId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTplId(item.id)}
                    className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition ${
                      active
                        ? "border-[#181D27] bg-[#181D27] text-white shadow-xs"
                        : "border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${active ? "text-panda-blue" : "text-panda-blueInk"}`} />
                    {item.title}
                  </button>
                );
              })}
            </MirageChipRow>
          ) : (
            <div className="grid grid-cols-7 gap-1.5 rounded-[14px] border border-panda-line bg-panda-panel p-1.5">
              {BLOG_POST_TYPES.map((item) => {
                const Icon = TYPE_ICONS[item.icon] || Wrench;
                const active = item.id === tplId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTplId(item.id)}
                    title={item.sub}
                    className={`flex items-center justify-center gap-2 rounded-[10px] px-2.5 py-2.5 text-center transition ${
                      active
                        ? "border border-panda-blue100 bg-white text-panda-blueInk shadow-xs"
                        : "text-panda-ink2 hover:bg-white/70 hover:text-panda-ink"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? "text-panda-blue" : "text-panda-muted"}`} />
                    <span className="truncate text-[12.5px] font-medium leading-tight">
                      {item.id === "brand" ? "Brand vs Brand" : item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* CENTERED 1280PX AIRY LIGHT PANDA HUB ATF HERO (100% Matching Figma 87:69500 & 46:431!) */}
        <div
          key={tplId}
          className={`rounded-[22px] border border-panda-line bg-white text-panda-ink shadow-[0_12px_34px_rgba(17,19,23,0.06)] ${
            isMob ? "p-4" : "p-6 sm:p-8"
          }`}
        >
          <div className={`grid gap-8 ${isMob || isTab ? "grid-cols-1" : "grid-cols-12 items-stretch"}`}>
            {/* LEFT COLUMN: Breadcrumb + Badges + H1 + Short Answer + Author + Template-Specific Bottom Bar */}
            <div className={`flex flex-col justify-between gap-5 ${isMob || isTab ? "" : "col-span-7"}`}>
              <div data-hero-copy>
                <div className="font-mono text-[10.5px] font-medium text-panda-muted">{tpl.breadcrumb}</div>

                <div className="mt-3">
                  {isMob ? (
                    <MirageChipRow bg="white" trackClassName="gap-2">
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-panda-blue100 bg-panda-blue50 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                        <ActiveIcon className="h-3 w-3" /> {tpl.badge}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-green">
                        <ShieldCheck className="h-3.5 w-3.5" /> Fact-checked by pro
                      </span>
                    </MirageChipRow>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-panda-blue100 bg-panda-blue50 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                        <ActiveIcon className="h-3 w-3" /> {tpl.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-green">
                        <ShieldCheck className="h-3.5 w-3.5" /> Fact-checked by Panda Hub Pro
                      </span>
                    </div>
                  )}
                </div>

                <h1
                  className={`mt-3.5 font-normal tracking-[-0.02em] text-panda-ink ${
                    isMob ? "text-[26px] leading-[1.18]" : "text-[38px] lg:text-[42px] leading-[1.12]"
                  }`}
                >
                  {tpl.title}
                </h1>

                <div className="mt-4 rounded-[14px] border border-panda-line bg-panda-panel p-4">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                    {tpl.shortLabel}
                  </div>
                  <p className="mt-1.5 text-justify text-[14px] leading-[1.64] text-panda-ink2">
                    {tpl.shortAnswer}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/parham-portrait.jpg"
                      alt="Panda Hub Certified Reviewer"
                      className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-panda-blue100"
                    />
                    <div>
                      <div className="text-[13px] font-medium text-panda-ink">
                        By Panda Hub Editorial | Reviewed by Marco R., Certified Pro
                      </div>
                      <div className="text-[11.5px] text-panda-muted">{tpl.readTime}</div>
                    </div>
                  </div>
                </div>

                {/* TEMPLATE-SPECIFIC BOTTOM LEFT MODULE */}
                {tplId === "comparison" && (
                  <div className={`mt-4 grid gap-3 ${isMob ? "grid-cols-1" : "grid-cols-2"}`}>
                    {[tpl.optionA, tpl.optionB].map((opt, idx) => (
                      <div
                        key={opt.name}
                        className={`rounded-[12px] border p-3.5 ${
                          idx === 1
                            ? "border-panda-blue100 bg-panda-blue50/70"
                            : "border-panda-line bg-panda-panel"
                        }`}
                      >
                        <div className="font-mono text-[9.5px] uppercase tracking-wider text-panda-blueInk">
                          {opt.label}
                        </div>
                        <div className="mt-0.5 text-[16px] font-medium text-panda-ink">{opt.name}</div>
                        <div className="mt-1 text-[12px] text-panda-ink2">{opt.life}</div>
                        <div className="text-[11.5px] text-panda-muted">{opt.note}</div>
                      </div>
                    ))}
                  </div>
                )}

                {tplId === "brand" && (
                  <div className={`mt-4 grid gap-3 ${isMob ? "grid-cols-1" : "grid-cols-2"}`}>
                    {[tpl.brandA, tpl.brandB].map((br, idx) => (
                      <div
                        key={br.name}
                        className={`flex items-center justify-between rounded-[12px] border p-3.5 ${
                          idx === 1
                            ? "border-panda-blue100 bg-panda-blue50/70"
                            : "border-panda-line bg-panda-panel"
                        }`}
                      >
                        <div>
                          <div className="text-[15.5px] font-medium text-panda-ink">{br.name}</div>
                          <div className="text-[11.5px] text-panda-muted">{br.sub}</div>
                        </div>
                        <div className="text-[20px] font-light text-panda-ink">{br.stat}</div>
                      </div>
                    ))}
                  </div>
                )}

                {tplId === "definition" && (
                  <div className="mt-4 rounded-[14px] border border-panda-line bg-panda-panel p-4">
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                      The 5 stages of a full detail
                    </div>
                    <div className="mt-2.5">
                      <MirageChipRow bg="panel" trackClassName="gap-1.5">
                        {tpl.stages.map((st) => {
                          const active = st.num === stageNum;
                          return (
                            <button
                              key={st.num}
                              type="button"
                              onClick={() => setStageNum(st.num)}
                              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition ${
                                active
                                  ? "bg-panda-blue text-white shadow-xs"
                                  : "border border-panda-line bg-white text-panda-ink2 hover:border-panda-blue"
                              }`}
                            >
                              {st.num}. {st.name}
                            </button>
                          );
                        })}
                      </MirageChipRow>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-[1.55] text-panda-ink2">
                      {activeStage.desc}
                    </p>
                  </div>
                )}

                {tpl.specs && (
                  <div className={`mt-4 grid gap-2.5 ${isMob ? "grid-cols-2" : "grid-cols-4"}`}>
                    {tpl.specs.map((sp) => (
                      <div
                        key={sp.k}
                        className="rounded-[12px] border border-panda-line bg-panda-panel px-3 py-2.5"
                      >
                        <div className="font-mono text-[9.5px] uppercase tracking-wider text-panda-blueInk">
                          {sp.k}
                        </div>
                        <div className="mt-0.5 text-[13.5px] font-medium text-panda-ink">{sp.v}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: TEMPLATE-SPECIFIC AIRY PANDA HUB PANEL (#F2F5F9 + #48A3FE CTA!) */}
            <div data-hero-card className={`flex flex-col ${isMob || isTab ? "" : "col-span-5"}`}>
              <div className="flex flex-1 flex-col justify-between rounded-[18px] border border-panda-line bg-panda-panel p-5 sm:p-6 text-panda-ink">
                {/* 1. HOW-TO GUIDE: Seat Cleaning Interactive Checklist */}
                {tplId === "how-to" && (
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                          Interactive Plan
                        </div>
                        <h2 className="text-[17px] font-medium text-panda-ink">
                          Your seat cleaning plan
                        </h2>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-panda-blue bg-panda-blue50 font-mono text-[11px] font-semibold text-panda-blueInk">
                        {doneCount}/{howToSteps.length}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-[10px] bg-panda-panel p-1">
                      {[
                        ["cloth", "Cloth seats"],
                        ["leather", "Leather seats"],
                      ].map(([id, lbl]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setMatTab(id)}
                          className={`rounded-[8px] py-1.5 text-[12.5px] font-medium transition ${
                            matTab === id
                              ? "bg-white text-panda-blueInk shadow-xs"
                              : "text-panda-muted hover:text-panda-ink"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3 space-y-2">
                      {howToSteps.map((st, idx) => {
                        const isDone = Boolean(checked[`${matTab}-${idx}`]);
                        return (
                          <button
                            key={st.title}
                            type="button"
                            onClick={() => toggleStep(idx)}
                            className={`flex w-full items-start justify-between gap-3 rounded-[10px] border px-3 py-2.5 text-left transition ${
                              isDone
                                ? "border-panda-green/35 bg-panda-greenTint/45"
                                : "border-panda-line bg-panda-panel hover:border-panda-blue100"
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10.5px] font-medium ${
                                  isDone
                                    ? "bg-panda-green text-white"
                                    : "bg-white text-panda-ink2 border border-panda-line"
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <div>
                                <div
                                  className={`text-[13px] font-medium ${
                                    isDone ? "text-panda-ink2 line-through" : "text-panda-ink"
                                  }`}
                                >
                                  {st.title}
                                </div>
                                <div className="mt-0.5 text-[11.5px] text-panda-muted">{st.desc}</div>
                              </div>
                            </div>
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border ${
                                isDone
                                  ? "border-panda-green bg-panda-green text-white"
                                  : "border-panda-line2 bg-white"
                              }`}
                            >
                              {isDone && <Check className="h-3.5 w-3.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* You need chips cleanly inside the How-To card (exact Koray artifact placement!) */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-panda-line pt-3">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
                        You need
                      </span>
                      {tpl.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-panda-line bg-panda-panel px-2.5 py-0.5 text-[11px] text-panda-ink2"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. COST GUIDE: Interactive Live Price Estimator */}
                {tplId === "cost" && (
                  <div>
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                      Price Estimator
                    </div>
                    <h2 className="text-[17px] font-medium text-panda-ink">
                      What will your detail cost?
                    </h2>

                    <div className="mt-3">
                      <div className="text-[11px] font-medium text-panda-muted">Service</div>
                      <div className="mt-1 grid grid-cols-3 gap-1.5 rounded-[10px] bg-panda-panel p-1">
                        {tpl.estimator.services.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setCostSvcId(s.id)}
                            className={`rounded-[8px] py-1.5 text-[12px] font-medium transition ${
                              costSvcId === s.id
                                ? "bg-white text-panda-blueInk shadow-xs"
                                : "text-panda-muted hover:text-panda-ink"
                            }`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <div className="text-[11px] font-medium text-panda-muted">Vehicle</div>
                      <div className="mt-1 grid grid-cols-3 gap-1.5 rounded-[10px] bg-panda-panel p-1">
                        {[
                          ["sedan", "Sedan"],
                          ["suv", "SUV"],
                          ["truck", "Truck"],
                        ].map(([id, lbl]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setCostVeh(id)}
                            className={`rounded-[8px] py-1.5 text-[12px] font-medium transition ${
                              costVeh === id
                                ? "bg-white text-panda-blueInk shadow-xs"
                                : "text-panda-muted hover:text-panda-ink"
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="text-[11px] text-panda-muted">Average price</div>
                      <div className="mt-0.5 flex flex-wrap items-baseline gap-2.5">
                        <span className="text-[36px] font-light leading-none text-panda-ink">
                          ${costVal}
                        </span>
                        <span className="text-[12px] text-panda-muted">
                          Typical range ${costSvc.min} to ${costSvc.max}
                        </span>
                      </div>

                      {/* Range slider indicator */}
                      <div className="mt-3">
                        <div className="relative h-2 w-full rounded-full bg-panda-panel2">
                          <div
                            className="h-2 rounded-full bg-panda-green transition-all duration-300"
                            style={{ width: `${costRangePct}%` }}
                          />
                          <span
                            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#181D27] bg-white shadow-xs transition-all duration-300"
                            style={{ left: `${costRangePct}%` }}
                          />
                        </div>
                        <div className="mt-1 flex justify-between font-mono text-[10px] text-panda-muted">
                          <span>${costSvc.min}</span>
                          <span>average</span>
                          <span>${costSvc.max}</span>
                        </div>
                      </div>

                      {/* Sedan / SUV / Truck comparison bars */}
                      <div className="mt-4 space-y-2 border-t border-panda-line pt-3">
                        {[
                          ["sedan", "Sedan", costSvc.sedan],
                          ["suv", "SUV", costSvc.suv],
                          ["truck", "Truck", costSvc.truck],
                        ].map(([id, lbl, val]) => {
                          const active = id === costVeh;
                          const wPct = Math.round((val / costSvc.max) * 100);
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setCostVeh(id)}
                              className="flex w-full items-center gap-3 text-left"
                            >
                              <span
                                className={`w-11 text-[12px] ${
                                  active ? "font-semibold text-panda-ink" : "text-panda-muted"
                                }`}
                              >
                                {lbl}
                              </span>
                              <div className="h-2 flex-1 rounded-full bg-panda-panel2">
                                <div
                                  className={`h-2 rounded-full transition-all duration-300 ${
                                    active ? "bg-panda-green" : "bg-panda-line2"
                                  }`}
                                  style={{ width: `${Math.min(100, wPct)}%` }}
                                />
                              </div>
                              <span
                                className={`w-10 text-right font-mono text-[12px] ${
                                  active ? "font-semibold text-panda-ink" : "text-panda-muted"
                                }`}
                              >
                                ${val}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. COMPARISON: Verdict Finder & Lifespan Chart */}
                {tplId === "comparison" && (
                  <div>
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                      Verdict Finder
                    </div>
                    <h2 className="text-[17px] font-medium text-panda-ink">
                      Which one fits your car?
                    </h2>

                    <div className="mt-3">
                      <div className="text-[11px] font-medium text-panda-muted">
                        Where is the car parked?
                      </div>
                      <div className="mt-1 grid grid-cols-2 gap-1.5 rounded-[10px] bg-panda-panel p-1">
                        {[
                          ["outside", "Outside"],
                          ["garage", "In a garage"],
                        ].map(([id, lbl]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setParked(id)}
                            className={`rounded-[8px] py-1.5 text-[12.5px] font-medium transition ${
                              parked === id
                                ? "bg-white text-panda-blueInk shadow-xs"
                                : "text-panda-muted hover:text-panda-ink"
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <div className="text-[11px] font-medium text-panda-muted">
                        How long will you keep it?
                      </div>
                      <div className="mt-1 grid grid-cols-2 gap-1.5 rounded-[10px] bg-panda-panel p-1">
                        {[
                          ["sell", "Selling soon"],
                          ["keep", "3+ years"],
                        ].map(([id, lbl]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setKeepDur(id)}
                            className={`rounded-[8px] py-1.5 text-[12.5px] font-medium transition ${
                              keepDur === id
                                ? "bg-white text-panda-blueInk shadow-xs"
                                : "text-panda-muted hover:text-panda-ink"
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Gradient Verdict Meter */}
                    <div className="mt-4">
                      <div className="relative h-2 w-full rounded-full bg-gradient-to-r from-panda-amber via-panda-line to-panda-blue">
                        <span
                          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#181D27] shadow-sm transition-all duration-300"
                          style={{ left: `${ceramicScore}%` }}
                        />
                      </div>
                      <div className="mt-1 flex justify-between font-mono text-[10px] text-panda-muted">
                        <span>Wax</span>
                        <span>Ceramic coating</span>
                      </div>
                    </div>

                    <div className="mt-3 rounded-[10px] border border-panda-blue100 bg-panda-blue50/75 p-3 text-[12.5px] leading-[1.55] text-panda-ink2">
                      <strong className="font-semibold text-panda-blueInk">{verdict.winner}</strong>{" "}
                      {verdict.body}
                    </div>

                    {/* Lifespan Chart (0 - 5 yrs) */}
                    <div className="mt-4 border-t border-panda-line pt-3">
                      <div className="text-[11px] font-medium text-panda-muted">
                        How long protection lasts
                      </div>
                      <div className="mt-2 space-y-2">
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <span className="w-14 font-medium text-panda-ink">Wax</span>
                          <div className="relative h-2 flex-1 rounded-full bg-panda-panel2">
                            <span className="absolute left-[4%] h-2 w-[9%] rounded-full bg-panda-amber" />
                          </div>
                          <span className="w-16 text-right font-mono text-[11px] text-panda-muted">
                            3 to 6 mo
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <span className="w-14 font-medium text-panda-ink">Ceramic</span>
                          <div className="relative h-2 flex-1 rounded-full bg-panda-panel2">
                            <span className="absolute left-[38%] h-2 w-[58%] rounded-full bg-panda-green" />
                          </div>
                          <span className="w-16 text-right font-mono text-[11px] font-medium text-panda-ink">
                            2 to 5 yrs
                          </span>
                        </div>
                      </div>
                      <div className="mt-1 flex justify-between pl-16 pr-16 font-mono text-[9.5px] text-panda-muted">
                        <span>0</span>
                        <span>1 yr</span>
                        <span>2 yrs</span>
                        <span>3 yrs</span>
                        <span>4 yrs</span>
                        <span>5 yrs</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. DEFINITION: Knowledge Panel */}
                {tplId === "definition" && (
                  <div>
                    <div className="relative overflow-hidden rounded-[12px]">
                      <img
                        src="/images/hero-detailing.jpg"
                        alt="Full detail in a driveway"
                        className="h-[132px] w-full object-cover"
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#181D27]/90 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                        Full detail in a driveway
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                        At a glance
                      </div>
                      <h2 className="text-[18px] font-medium text-panda-ink">Car detailing</h2>
                      <div className="text-[11.5px] text-panda-muted">noun | vehicle care service</div>
                    </div>

                    <div className="mt-3 divide-y divide-panda-line text-[12.5px]">
                      {tpl.facts.map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between py-2">
                          <span className="text-panda-muted">{k}</span>
                          <span className="font-medium text-panda-ink">{v}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-panda-muted">Related</span>
                      {tpl.related.map((r) => (
                        <span
                          key={r}
                          className="rounded-full bg-panda-blue50 px-2.5 py-0.5 text-[11px] font-medium text-panda-blueInk"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. BRAND COMPARISON: Head to Head */}
                {tplId === "brand" && (
                  <div>
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                      Head to head
                    </div>
                    <h2 className="text-[17px] font-medium text-panda-ink">
                      Toyota vs Honda, by the numbers
                    </h2>

                    <div className="mt-3 grid grid-cols-3 gap-1 rounded-[10px] bg-panda-panel p-1">
                      {[
                        ["whole", "Whole brand"],
                        ["compact", "Corolla vs Civic"],
                        ["suv", "RAV4 vs CR-V"],
                      ].map(([id, lbl]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setBrandTab(id)}
                          className={`rounded-[8px] px-1.5 py-1.5 text-[11.5px] font-medium transition ${
                            brandTab === id
                              ? "bg-white text-panda-blueInk shadow-xs"
                              : "text-panda-muted hover:text-panda-ink"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center gap-4 text-[11px] text-panda-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-slate-400" /> Toyota
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-panda-blue" /> Honda
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-3 w-px bg-slate-300" /> Industry avg
                      </span>
                    </div>

                    <div className="mt-3 space-y-3">
                      {brandDs.metrics.map((m) => (
                        <div key={m.name}>
                          <div className="flex items-center justify-between text-[12px]">
                            <span className="font-medium text-panda-ink">{m.name}</span>
                            <span className="font-mono text-[10px] font-medium uppercase text-panda-blueInk">
                              {m.winner}
                            </span>
                          </div>
                          <div className="relative mt-1.5 space-y-1.5">
                            <div className="flex items-center gap-2">
                              <div className="h-2 flex-1 rounded-full bg-panda-panel2">
                                <div
                                  className="h-2 rounded-full bg-slate-400 transition-all duration-300"
                                  style={{ width: `${m.aPct}%` }}
                                />
                              </div>
                              <span className="w-10 text-right font-mono text-[11px] text-panda-ink2">
                                {m.aVal}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="h-2 flex-1 rounded-full bg-panda-panel2">
                                <div
                                  className="h-2 rounded-full bg-panda-blue transition-all duration-300"
                                  style={{ width: `${m.bPct}%` }}
                                />
                              </div>
                              <span className="w-10 text-right font-mono text-[11px] font-semibold text-panda-blueInk">
                                {m.bVal}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. CAR PART: Clickable Car Diagram */}
                {tplId === "car-part" && (
                  <div>
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                      Interactive Diagram
                    </div>
                    <h2 className="text-[17px] font-medium text-panda-ink">
                      Where is the fender on a car?
                    </h2>

                    <div className="mt-3 overflow-hidden rounded-[12px] border border-panda-line bg-panda-panel p-3">
                      <svg viewBox="0 0 420 124" className="w-full" fill="none">
                        {/* Sedan body */}
                        <path
                          d="M46 84 L46 64 Q48 54 66 52 L122 48 L162 26 L262 26 L304 49 L358 56 Q374 58 376 72 L376 84 Z"
                          fill="#FFFFFF"
                          stroke="#94A3B8"
                          strokeWidth="2"
                        />
                        {/* Windows */}
                        <path d="M130 49 L164 31 L210 31 L210 49 Z" fill="#EAF4FF" stroke="#94A3B8" strokeWidth="1.5" />
                        <path d="M216 31 L258 31 L294 49 L216 49 Z" fill="#EAF4FF" stroke="#94A3B8" strokeWidth="1.5" />

                        {/* Highlighted region based on activePart */}
                        {partId === "rear-quarter" && (
                          <path d="M46 64 Q48 54 66 52 L122 48 L122 84 L46 84 Z" fill="#48A3FE" fillOpacity="0.32" stroke="#1667C2" strokeWidth="2" />
                        )}
                        {partId === "rear-door" && (
                          <rect x="128" y="49" width="84" height="35" fill="#48A3FE" fillOpacity="0.32" stroke="#1667C2" strokeWidth="2" />
                        )}
                        {partId === "front-door" && (
                          <rect x="212" y="49" width="76" height="35" fill="#48A3FE" fillOpacity="0.32" stroke="#1667C2" strokeWidth="2" />
                        )}
                        {partId === "front-fender" && (
                          <path d="M288 49 L348 55 L348 84 L288 84 Z" fill="#48A3FE" fillOpacity="0.34" stroke="#1667C2" strokeWidth="2" />
                        )}
                        {partId === "hood" && (
                          <path d="M294 49 L358 56 L354 62 L292 56 Z" fill="#48A3FE" fillOpacity="0.45" stroke="#1667C2" strokeWidth="2" />
                        )}
                        {partId === "bumper" && (
                          <path d="M350 56 Q374 58 376 72 L376 84 L350 84 Z" fill="#48A3FE" fillOpacity="0.34" stroke="#1667C2" strokeWidth="2" />
                        )}

                        {/* Wheels */}
                        <circle cx="104" cy="86" r="19" fill="#181D27" />
                        <circle cx="104" cy="86" r="8" fill="#E2E8F0" />
                        <circle cx="318" cy="86" r="19" fill="#181D27" />
                        <circle cx="318" cy="86" r="8" fill="#E2E8F0" />

                        {/* Clickable hotspots */}
                        {tpl.parts.map((pt) => {
                          const active = pt.id === partId;
                          return (
                            <g
                              key={pt.id}
                              onClick={() => setPartId(pt.id)}
                              className="cursor-pointer"
                            >
                              {active && (
                                <circle cx={pt.cx} cy={pt.cy} r="12" fill="#48A3FE" fillOpacity="0.24" />
                              )}
                              <circle
                                cx={pt.cx}
                                cy={pt.cy}
                                r={active ? 7 : 5.5}
                                fill={active ? "#48A3FE" : "#FFFFFF"}
                                stroke={active ? "#FFFFFF" : "#4A505C"}
                                strokeWidth="2.2"
                              />
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="mt-3">
                      <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
                        Tap a dot to inspect the part
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-[15.5px] font-medium text-panda-blueInk">
                          {activePart.name}
                        </span>
                        <span className="rounded-full bg-panda-panel px-2.5 py-0.5 text-[11px] text-panda-muted">
                          {activePart.alias}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] leading-[1.58] text-panda-ink2">
                        {activePart.desc}
                      </p>
                    </div>
                  </div>
                )}

                {/* 7. ENGINE TOPIC: 5 Engine Layouts Explorer */}
                {tplId === "engine" && (
                  <div>
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                      Layout Explorer
                    </div>
                    <h2 className="text-[17px] font-medium text-panda-ink">
                      5 engine layouts, side by side
                    </h2>

                    <div className="mt-3 grid grid-cols-5 gap-1 rounded-[10px] bg-panda-panel p-1">
                      {tpl.layouts.map((eng) => (
                        <button
                          key={eng.id}
                          type="button"
                          onClick={() => setEngineId(eng.id)}
                          className={`rounded-[8px] py-1.5 text-[12px] font-medium transition ${
                            engineId === eng.id
                              ? "bg-white text-panda-blueInk shadow-xs"
                              : "text-panda-muted hover:text-panda-ink"
                          }`}
                        >
                          {eng.label}
                        </button>
                      ))}
                    </div>

                    <div className={`mt-3 flex gap-3.5 rounded-[12px] border border-panda-line bg-panda-panel p-3.5 ${isMob ? "flex-col items-start" : "items-center"}`}>
                      <EngineSchematic layout={activeEngine.id} />
                      <div>
                        <div className="text-[15px] font-medium text-panda-blueInk">
                          {activeEngine.title}
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.55] text-panda-ink2">
                          {activeEngine.desc}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 divide-y divide-panda-line text-[12.5px]">
                      {[
                        ["Usually found in", activeEngine.foundIn],
                        ["Strength", activeEngine.strength],
                        ["Trade-off", activeEngine.tradeoff],
                      ].map(([k, v]) => (
                        <div key={k} className="flex items-start justify-between gap-3 py-2">
                          <span className="shrink-0 text-panda-muted">{k}</span>
                          <span className="text-right font-medium text-panda-ink">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* DYNAMIC TEMPLATE CTA (Panda Hub Light Blue Banner + #48A3FE Button!) */}
                <a
                  href="https://www.pandahub.com/book"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-between gap-3 rounded-[14px] border border-panda-blue100 bg-panda-blue50 px-4 py-3 text-panda-ink transition hover:border-panda-blue"
                >
                  <div>
                    <div className="font-mono text-[9.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                      {tpl.ctaEyebrow}
                    </div>
                    <div className="text-[13px] font-medium text-panda-ink">{tpl.ctaTitle}</div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-panda-blue px-3.5 py-2 text-[12px] font-medium text-white shadow-xs">
                    {tpl.ctaBtn} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
