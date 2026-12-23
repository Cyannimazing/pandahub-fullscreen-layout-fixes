"use client";

import { useState } from "react";
import { MapPin, ShieldCheck, Star, Truck } from "lucide-react";
import {
  CALIFORNIA_CITIES,
  CUSTOMER_REVIEWS,
  LA_DISTRICTS,
  STATE_SERVICES,
} from "@/content/pages.mjs";
import CaliforniaReliefMap from "./CaliforniaReliefMap";
import MirageChipRow from "./MirageChipRow";

export function StateView({ device = "full" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";
  const isDesk = device === "desktop";
  const padClass = isMob ? "px-4" : isTab ? "px-6" : isDesk ? "px-10" : "px-5 sm:px-8 xl:px-0";

  const [selectedCityId, setSelectedCityId] = useState("los-angeles");
  const [svcId, setSvcId] = useState("full");
  const [vehicle, setVehicle] = useState("Sedan");
  const [fallbackMode, setFallbackMode] = useState(false);

  const city = CALIFORNIA_CITIES.find((c) => c.id === selectedCityId) || CALIFORNIA_CITIES[4];
  const svc = STATE_SERVICES.find((s) => s.id === svcId) || STATE_SERVICES[2];
  const mult = vehicle === "SUV" ? 1.15 : vehicle === "Truck" ? 1.24 : 1;
  const price = Math.round(svc.base * mult);

  return (
    <div className="bg-white py-9 lg:py-12">
      <div className={`mx-auto max-w-[1280px] ${padClass}`}>
        {/* Flagship Fix: De-boxed open Panda Hub canvas (zero double-card nesting!) */}
        <div>
          <div className={`grid gap-8 ${isMob || isTab ? "grid-cols-1" : "grid-cols-12 items-stretch"}`}>
            {/* Left Column: H1 + Icon Badges + Compact Price Estimator (Flush bottom alignment!) */}
            <div className={`flex flex-col justify-between gap-4 ${isMob || isTab ? "" : "col-span-6"}`}>
              <div data-hero-copy>
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                Home / Locations / California
              </span>

              <h1
                className={`mt-2.5 font-normal tracking-[-0.02em] text-panda-ink ${
                  isMob ? "text-[28px] leading-[1.16]" : "text-[40px] lg:text-[44px] leading-[1.12]"
                }`}
              >
                Mobile Car Detailing in California
              </h1>

              {/* 3 California Badges: truly scrollable MirageChipRow on Mobile! */}
              {isMob ? (
                <MirageChipRow bg="white" className="mt-3" trackClassName="gap-2">
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-panda-blue100 bg-panda-blue50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-blueInk">
                    <ShieldCheck className="h-3.5 w-3.5" /> 240 Certified Pros
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-panda-amber50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-amberInk">
                    <Star className="h-3 w-3 fill-current" /> 4.9 from 3,820 reviews
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-green">
                    <MapPin className="h-3.5 w-3.5" /> 31 California cities
                  </span>
                </MirageChipRow>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-panda-blue100 bg-panda-blue50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-blueInk">
                    <ShieldCheck className="h-3.5 w-3.5" /> 240 Certified Pros
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-panda-amber50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-amberInk">
                    <Star className="h-3 w-3 fill-current" /> 4.9 from 3,820 reviews
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-green">
                    <MapPin className="h-3.5 w-3.5" /> 31 California cities
                  </span>
                </div>
              )}

              <p className="mt-3.5 text-justify text-[14px] leading-[1.64] text-panda-ink2">
                Mobile car wash and detailing in California is carried out at your address by 240
                Panda Hub Certified pros across 31 cities, from interior shampoo in{" "}
                <strong className="font-medium text-panda-ink">{city.name}</strong> ({city.pros}{" "}
                pros, median ${city.median}) to ceramic protection in San Diego. First slots open
                the same day.
              </p>
              </div>

              {/* Compact Price Estimator (Single-line crisp header + scrollable MirageChipRow services on Mobile!) */}
              <div className="rounded-[14px] border border-panda-line bg-panda-panel p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                    Estimator | {city.name}
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-panda-greenTint px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase text-panda-green">
                    {city.slot}
                  </span>
                </div>

                {isMob ? (
                  <MirageChipRow bg="panel" className="mt-2.5" trackClassName="gap-2">
                    {STATE_SERVICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSvcId(s.id)}
                        className={`shrink-0 whitespace-nowrap rounded-[9px] px-3.5 py-2 text-[12.5px] font-medium transition ${
                          s.id === svcId
                            ? "bg-[#181D27] text-white"
                            : "border border-panda-line bg-white text-panda-ink2 hover:border-panda-blue"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </MirageChipRow>
                ) : (
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {STATE_SERVICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSvcId(s.id)}
                        className={`whitespace-nowrap rounded-[9px] px-2.5 py-2 text-[12.5px] font-medium transition ${
                          s.id === svcId
                            ? "bg-[#181D27] text-white"
                            : "border border-panda-line bg-white text-panda-ink2 hover:border-panda-blue"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {["Sedan", "SUV", "Truck"].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVehicle(v)}
                      className={`rounded-[9px] px-2 py-1.5 text-[12px] font-medium transition ${
                        v === vehicle
                          ? "border border-panda-blue bg-panda-blue50 text-panda-blueInk"
                          : "border border-panda-line bg-white text-panda-ink2"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-panda-line pt-3">
                  <div>
                    <div className="text-[28px] font-light leading-none text-panda-ink">${price}</div>
                    <div className="mt-1 text-[11.5px] text-panda-muted">
                      {svc.label}, {vehicle.toLowerCase()} | Typical range {svc.range}
                    </div>
                  </div>
                  <div className={isMob ? "grid w-full grid-cols-2 gap-2" : "flex gap-2"}>
                    <a
                      href="https://www.pandahub.com/state/california"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[10px] bg-panda-blue px-4 py-2.5 text-center text-[13px] font-medium text-white shadow-xs transition hover:bg-[#3695F5]"
                    >
                      Show {city.pros} pros
                    </a>
                    <a
                      href="https://www.pandahub.com/book"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[10px] border border-panda-line2 bg-white px-4 py-2.5 text-center text-[13px] font-medium text-panda-ink transition hover:border-panda-blue"
                    >
                      Book detail
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive California Relief Map (Flush equal height with Left Column!) */}
            <div data-hero-card className={`flex flex-col ${isMob || isTab ? "" : "col-span-6"}`}>
              <CaliforniaReliefMap
                selectedId={selectedCityId}
                onSelect={setSelectedCityId}
                compact={isMob}
              />
            </div>
          </div>
        </div>

        {/* Lower Conversion Module: Certified City Directory OR Customer-First Reviews Fallback */}
        <div className="mt-6 rounded-[18px] border border-panda-line bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                {fallbackMode
                  ? "LOW-PROVIDER FALLBACK: VERIFIED CUSTOMER REVIEWS"
                  : "CALIFORNIA COVERAGE BY CITY (CLICK TO HIGHLIGHT MAP)"}
              </span>
              <h2 className="mt-1 text-[22px] font-normal text-panda-ink">
                {fallbackMode
                  ? "Verified California Customer Reviews Replace Low-Roster Cards"
                  : "Select Any California Metro to Compare Live Certified Pro Coverage"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setFallbackMode((p) => !p)}
              className="rounded-full border border-panda-line bg-panda-panel px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-ink2 transition hover:border-panda-blue hover:text-panda-blueInk"
            >
              {fallbackMode ? "Switch to: Certified Pros" : "Preview: Low-Pro Reviews Fallback"}
            </button>
          </div>

          {fallbackMode ? (
            <div className={`mt-4 grid gap-4 ${isMob ? "grid-cols-1" : "grid-cols-3"}`}>
              {CUSTOMER_REVIEWS.map((rev) => (
                <div key={rev.name} className="rounded-[14px] border border-panda-line bg-panda-panel p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium text-panda-green">
                      {rev.rating} STARS | VERIFIED
                    </span>
                    <span className="text-[11.5px] text-panda-muted">{rev.city}</span>
                  </div>
                  <p className="mt-2.5 text-justify text-[13px] leading-[1.6] text-panda-ink2">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-3 text-[12px] font-medium text-panda-ink">
                    {rev.name} <span className="font-normal text-panda-muted">| {rev.car}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div data-reveal-grid className={`mt-4 grid gap-3 ${isMob ? "grid-cols-1" : isTab ? "grid-cols-2" : "grid-cols-4"}`}>
              {CALIFORNIA_CITIES.map((c) => {
                const active = c.id === selectedCityId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCityId(c.id)}
                    className={`rounded-[14px] border p-4 text-left transition ${
                      active
                        ? "border-panda-blue bg-panda-blue50 shadow-xs"
                        : "border-panda-line bg-panda-panel hover:border-panda-blue100 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[14.5px] font-medium text-panda-ink">{c.name}</span>
                      <span className="font-mono text-[11px] font-medium text-panda-blueInk">
                        {c.pros} pros
                      </span>
                    </div>
                    <div className="mt-1.5 text-[12px] text-panda-ink2">
                      Median ${c.median} | {c.rating} stars
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase text-panda-green">
                      {c.slot}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CityView({ device = "full" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";
  const isDesk = device === "desktop";
  const padClass = isMob ? "px-4" : isTab ? "px-6" : isDesk ? "px-10" : "px-5 sm:px-8 xl:px-0";

  const [districtId, setDistrictId] = useState("los-angeles");
  const [reviewsOnly, setReviewsOnly] = useState(false);

  const dist = LA_DISTRICTS.find((d) => d.id === districtId) || LA_DISTRICTS[0];

  return (
    <div className="bg-white py-8 lg:py-10">
      <div className={`mx-auto max-w-[1280px] ${padClass}`}>
        <div className={`grid gap-7 ${isMob || isTab ? "grid-cols-1" : "grid-cols-12 items-stretch"}`}>
          {/* Left: City Headline + Copy + Reviews */}
          <div className={`flex flex-col justify-between gap-5 ${isMob || isTab ? "" : "col-span-7"}`}>
            <div data-hero-copy>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                Home / Locations / California / Los Angeles
              </span>
              <button
                type="button"
                onClick={() => setReviewsOnly((p) => !p)}
                className="rounded-full border border-panda-line bg-panda-panel px-2.5 py-1 font-mono text-[10px] font-medium uppercase text-panda-ink2 hover:border-panda-blue"
              >
                {reviewsOnly ? "Showing: Reviews Only" : "Toggle: Low-Pro Reviews Fallback"}
              </button>
            </div>

            <h1
              className={`mt-2.5 font-normal tracking-[-0.02em] text-panda-ink ${
                isMob ? "text-[28px] leading-[1.16]" : "text-[42px] leading-[1.12]"
              }`}
            >
              Mobile Car Detailing in {dist.name}
            </h1>

            {isMob ? (
              <MirageChipRow bg="white" className="mt-3" trackClassName="gap-2">
                <span className="shrink-0 whitespace-nowrap rounded-full bg-panda-blue px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-white">
                  from ${dist.from}
                </span>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-panda-line bg-panda-panel px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-ink">
                  {dist.pros} Panda Hub Certified Pros
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-panda-amber50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-amberInk">
                  <Star className="h-3 w-3 fill-current" /> 4.9 from 1,240 reviews
                </span>
              </MirageChipRow>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-panda-blue px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-white">
                  from ${dist.from}
                </span>
                <span className="rounded-full border border-panda-line bg-panda-panel px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-ink">
                  {dist.pros} Panda Hub Certified Pros
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-panda-amber50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase text-panda-amberInk">
                  <Star className="h-3 w-3 fill-current" /> 4.9 from 1,240 reviews
                </span>
              </div>
            )}

            <p className="mt-3.5 text-justify text-[14.5px] leading-[1.66] text-panda-ink2">
              Mobile car detailing in {dist.name} is delivered directly to your home or workplace by{" "}
              <strong className="font-medium text-panda-ink">{dist.pros} Panda Hub Certified pros</strong>{" "}
              across 14 Los Angeles districts. Average interior detail is ${dist.median}, median
              first reply is {dist.reply}, and next available driveway slot opens {dist.slot}.
            </p>

            {/* District Selector Chips (Truly scrollable MirageChipRow on Mobile!) */}
            <div className="mt-5">
              <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
                Pick a Los Angeles district
              </div>
              <div className="mt-2">
                {isMob ? (
                  <MirageChipRow bg="white" trackClassName="gap-2">
                    {LA_DISTRICTS.map((d) => {
                      const active = d.id === districtId;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setDistrictId(d.id)}
                          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                            active
                              ? "border-panda-blue bg-[#181D27] text-white"
                              : "border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          {d.name} ({d.pros})
                        </button>
                      );
                    })}
                  </MirageChipRow>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {LA_DISTRICTS.map((d) => {
                      const active = d.id === districtId;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setDistrictId(d.id)}
                          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                            active
                              ? "border-panda-blue bg-[#181D27] text-white"
                              : "border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          {d.name} ({d.pros})
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            </div>

            {/* Verified Customer Reviews Grid + 2-Col Guarantees */}
            <div className="space-y-3.5">
              <div className={`grid gap-3.5 ${isMob ? "grid-cols-1" : "grid-cols-2"}`}>
                {CUSTOMER_REVIEWS.slice(0, 2).map((rev) => (
                  <div
                    key={rev.name}
                    className="rounded-[14px] border border-panda-line bg-panda-panel p-4"
                  >
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-green">
                      {rev.rating} stars | {rev.city}
                    </div>
                    <p className="mt-2 text-justify text-[13px] leading-[1.58] text-panda-ink2">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                    <div className="mt-2.5 text-[12px] font-medium text-panda-ink">
                      {rev.name} <span className="font-normal text-panda-muted">| {rev.car}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className={`grid gap-3 ${isMob ? "grid-cols-1" : "grid-cols-2"}`}>
                <div className="flex items-center gap-3 rounded-[12px] border border-panda-line bg-white px-3.5 py-2.5">
                  <Truck className="h-4 w-4 shrink-0 text-panda-blueInk" />
                  <div>
                    <div className="text-[12.5px] font-medium text-panda-ink">Onboard water & power</div>
                    <div className="text-[11px] text-panda-muted">No driveway hookups required</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[12px] border border-panda-line bg-white px-3.5 py-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-panda-blueInk" />
                  <div>
                    <div className="text-[12.5px] font-medium text-panda-ink">48-hour Panda Hub Guarantee</div>
                    <div className="text-[11px] text-panda-muted">Vetted & insured local partners</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Coverage Dark Panel */}
          <div data-hero-card className={`flex flex-col ${isMob || isTab ? "" : "col-span-5"}`}>
            <div className={`flex flex-1 flex-col justify-between rounded-[20px] bg-[#181D27] text-white shadow-[0_14px_36px_rgba(17,19,23,0.16)] ${isMob ? "p-4" : "p-5 sm:p-6"}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blue100">
                  Live Coverage in {dist.name}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-panda-greenTint">
                  <span className="h-1.5 w-1.5 rounded-full bg-panda-green" /> 14 pros on road
                </span>
              </div>

              <div className="mt-3 text-[20px] font-medium leading-snug">
                {dist.pros} Panda Hub Certified pros in 14 districts
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  [`$${dist.median}`, "Average interior detail"],
                  [dist.reply, "Median first reply"],
                  [dist.slot, "Next driveway slot"],
                  ["4.9 / 5", "From 1,240 reviews"],
                ].map(([v, l]) => (
                  <div
                    key={l}
                    className="rounded-[12px] border border-white/10 bg-white/5 px-3.5 py-3"
                  >
                    <div className="text-[20px] font-medium text-white">{v}</div>
                    <div className="mt-0.5 text-[11.5px] text-panda-blue100">{l}</div>
                  </div>
                ))}
              </div>

              {!reviewsOnly ? (
                <div
                  className={`mt-4 flex gap-3 rounded-[14px] border border-panda-blue/40 bg-white/10 p-3.5 ${
                    isMob ? "flex-col items-start" : "items-center justify-between"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-panda-blue font-mono text-[12px] font-medium text-white">
                      {dist.pro.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-[13.5px] font-medium text-white">
                        {dist.pro} <ShieldCheck className="h-3.5 w-3.5 text-panda-blue" />
                      </div>
                      <div className="text-[11.5px] text-panda-blue100">
                        Panda Hub Partner | {dist.proReviews} verified reviews
                      </div>
                    </div>
                  </div>
                  <div className={isMob ? "flex items-center gap-2.5 pl-[52px]" : "text-right"}>
                    <div className="text-[14px] font-medium text-white">from ${dist.from}</div>
                    <div className="font-mono text-[10px] text-panda-greenTint">{dist.slot}</div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 rounded-[14px] border border-panda-green/40 bg-white/10 p-3.5 text-[12.5px] text-white/90">
                  Reviews-first mode active: provider roster hidden cleanly while customer rating
                  proof and direct booking remain front and center.
                </div>
              )}

              <a
                href="https://www.pandahub.com/car-detailing/los-angeles-ca"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block w-full rounded-[10px] bg-panda-blue py-3 text-center text-[14px] font-medium text-white transition hover:bg-[#3695F5]"
              >
                Book in {dist.name} now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
