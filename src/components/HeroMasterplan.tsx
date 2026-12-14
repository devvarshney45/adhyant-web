"use client";

import { useState } from "react";
import Image from "next/image";
import { COMPANY_INFO, DISCIPLINES } from "@/data/company";

export default function HeroMasterplan() {
  const [activeZone, setActiveZone] = useState<string>("all");

  return (
    <section
      id="masterplan"
      className="relative bg-gradient-to-b from-navy-deep via-navy-base to-navy-deep blueprint-grid-dark border-b border-white/10 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Brand Stage & Value Proposition */}
          <div className="lg:col-span-5 space-y-6">
            {/* Pure White Logo Stage */}
            <div className="rounded-2xl bg-white border border-surface-line shadow-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-surface-line">
                <Image
                  src="/images/logo.jpeg"
                  alt="Adyant Buildtech LLP Logo"
                  width={180}
                  height={64}
                  className="h-12 sm:h-16 w-auto object-contain block"
                  priority
                />
                <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-surface-ice border border-surface-line text-navy-base font-semibold">
                  LLP ID: {COMPANY_INFO.llpId}
                </span>
              </div>
              <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-navy-base">
                  Tikamgarh, Madhya Pradesh
                </span>
                <span className="font-mono text-[11px] text-navy-accent">
                  GST: {COMPANY_INFO.gst}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-cad-sky/30 bg-navy-card/80 px-3 py-1 text-[11px] font-mono text-cad-sky">
                <span className="h-1.5 w-1.5 rounded-full bg-cad-cyan" />
                <span>CIVIL ENGINEERING &amp; INFRASTRUCTURE CONSULTANCY</span>
              </div>

              <h1 className="font-brand text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight">
                Precision Engineering From Survey to Execution.
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {COMPANY_INFO.description} Delivering code-compliant DPRs, structural designs,
                highways, water supply networks, and renewable civil infrastructure.
              </p>

              {/* Responsive CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="#disciplines"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-cad-cyan text-navy-deep hover:bg-cad-sky px-5 py-3 text-sm font-semibold shadow-lg transition-colors text-center"
                >
                  Explore 7 Disciplines
                </a>
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-white/25 bg-navy-card/80 text-white hover:bg-navy-elevated px-5 py-3 text-sm font-semibold transition-colors text-center"
                >
                  Request Consultancy
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 7-Sector Masterplan Blueprint */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-navy-card/90 border border-cad-sky/25 shadow-2xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cad-sky">
                    INTERACTIVE 7-SECTOR MASTERPLAN
                  </span>
                  <h2 className="text-sm sm:text-base font-semibold text-white">
                    Integrated Civil Infrastructure Blueprint
                  </h2>
                </div>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-navy-deep border border-cad-sky/30 text-cad-cyan">
                  CAD / BIM LIVE VIEW
                </span>
              </div>

              {/* Filter Chips */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setActiveZone("all")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                    activeZone === "all"
                      ? "bg-cad-cyan text-navy-deep border-cad-cyan font-semibold"
                      : "bg-navy-deep/70 text-slate-300 border-white/15 hover:border-cad-sky/50"
                  }`}
                >
                  All Sectors
                </button>
                {DISCIPLINES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveZone(d.id)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                      activeZone === d.id
                        ? "bg-cad-cyan text-navy-deep border-cad-cyan font-semibold"
                        : "bg-navy-deep/70 text-slate-300 border-white/15 hover:border-cad-sky/50"
                    }`}
                  >
                    {d.code}. {d.shortTitle}
                  </button>
                ))}
              </div>

              {/* 2D Animated Blueprint SVG */}
              <div className="rounded-xl bg-navy-deep border border-white/10 p-2 sm:p-3 overflow-hidden">
                <svg
                  viewBox="0 0 360 150"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Interactive 2D Civil Engineering Masterplan"
                >
                  {/* Base Grid */}
                  <defs>
                    <pattern id="smallGrid" width="12" height="12" patternUnits="userSpaceOnUse">
                      <path
                        d="M 12 0 L 0 0 0 12"
                        fill="none"
                        stroke="rgba(56,189,248,0.08)"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="360" height="150" fill="url(#smallGrid)" />

                  {/* Ground Datum Line */}
                  <line x1="10" y1="125" x2="350" y2="125" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.4" />

                  {/* 01. Survey Zone */}
                  <g className={`pano-zone ${activeZone !== "all" && activeZone !== "survey" ? "pano-dimmed" : ""}`}>
                    <polygon points="38,125 48,97 58,125" fill="none" stroke="#38BDF8" strokeWidth="1.2" />
                    <circle cx="48" cy="95" r="3" fill="#00A8E8" />
                    <line
                      x1="48"
                      y1="95"
                      x2="120"
                      y2="65"
                      stroke="#00A8E8"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                      className="anim-survey-laser"
                    />
                    <text x="20" y="140" fill="#94A3B8" fontSize="6" fontFamily="monospace">
                      01.SURVEY
                    </text>
                  </g>

                  {/* 02. Architecture Zone */}
                  <g className={`pano-zone ${activeZone !== "all" && activeZone !== "architecture" ? "pano-dimmed" : ""}`}>
                    <path
                      d="M 85 125 L 85 75 Q 110 50 135 75 L 135 125"
                      fill="rgba(0,168,232,0.08)"
                      stroke="#38BDF8"
                      strokeWidth="1.3"
                      className="anim-arch-draw"
                    />
                    <text x="90" y="140" fill="#94A3B8" fontSize="6" fontFamily="monospace">
                      02.ARCH
                    </text>
                  </g>

                  {/* 03. Structural Zone */}
                  <g className={`pano-zone ${activeZone !== "all" && activeZone !== "structural" ? "pano-dimmed" : ""}`}>
                    <rect x="150" y="65" width="42" height="60" fill="none" stroke="#F59E0B" strokeWidth="1.2" />
                    <line x1="150" y1="85" x2="192" y2="85" stroke="#F59E0B" strokeWidth="1" />
                    <line x1="150" y1="105" x2="192" y2="105" stroke="#F59E0B" strokeWidth="1" />
                    <path d="M 171 50 L 171 62 M 167 58 L 171 62 L 175 58" stroke="#F59E0B" strokeWidth="1.2" fill="none" className="anim-load-bob" />
                    <text x="152" y="140" fill="#94A3B8" fontSize="6" fontFamily="monospace">
                      03.STRUCT
                    </text>
                  </g>

                  {/* 04. Roads & Bridges Zone */}
                  <g className={`pano-zone ${activeZone !== "all" && activeZone !== "roads" ? "pano-dimmed" : ""}`}>
                    <line x1="10" y1="115" x2="350" y2="115" stroke="#64748B" strokeWidth="4" strokeOpacity="0.35" />
                    <line
                      x1="10"
                      y1="115"
                      x2="350"
                      y2="115"
                      stroke="#F59E0B"
                      strokeWidth="1"
                      strokeDasharray="8 6"
                      className="anim-road-dash"
                    />
                    <rect x="0" y="109" width="12" height="5" rx="1.5" fill="#00A8E8" className="anim-vehicle-move" />
                  </g>

                  {/* 05. Water & Drainage Zone */}
                  <g className={`pano-zone ${activeZone !== "all" && activeZone !== "water" ? "pano-dimmed" : ""}`}>
                    <rect x="210" y="60" width="24" height="18" rx="2" fill="rgba(0,168,232,0.15)" stroke="#00A8E8" strokeWidth="1.2" />
                    <line x1="215" y1="78" x2="215" y2="125" stroke="#38BDF8" strokeWidth="1" />
                    <line x1="229" y1="78" x2="229" y2="125" stroke="#38BDF8" strokeWidth="1" />
                    <path
                      d="M 222 78 L 222 120 L 270 120"
                      fill="none"
                      stroke="#00A8E8"
                      strokeWidth="1.4"
                      strokeDasharray="6 4"
                      className="anim-water-glide"
                    />
                    <text x="206" y="140" fill="#94A3B8" fontSize="6" fontFamily="monospace">
                      05.WATER
                    </text>
                  </g>

                  {/* 06. Solar & Energy Zone */}
                  <g className={`pano-zone ${activeZone !== "all" && activeZone !== "solar" ? "pano-dimmed" : ""}`}>
                    <polygon points="265,102 295,88 302,94 272,108" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" strokeWidth="1.2" />
                    <line x1="282" y1="103" x2="282" y2="125" stroke="#38BDF8" strokeWidth="1.2" />
                    <line x1="270" y1="65" x2="282" y2="85" stroke="#F59E0B" strokeWidth="1" className="anim-solar-ray" />
                    <line x1="286" y1="62" x2="292" y2="82" stroke="#F59E0B" strokeWidth="1" className="anim-solar-ray" />
                    <text x="266" y="140" fill="#94A3B8" fontSize="6" fontFamily="monospace">
                      06.SOLAR
                    </text>
                  </g>

                  {/* 07. CAD & DPR Sweep */}
                  <g className={`pano-zone ${activeZone !== "all" && activeZone !== "cad" ? "pano-dimmed" : ""}`}>
                    <line
                      x1="12"
                      y1="15"
                      x2="12"
                      y2="128"
                      stroke="#00A8E8"
                      strokeWidth="1"
                      strokeOpacity="0.6"
                      className="anim-cad-sweep"
                    />
                    <text x="315" y="140" fill="#94A3B8" fontSize="6" fontFamily="monospace">
                      07.CAD
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
