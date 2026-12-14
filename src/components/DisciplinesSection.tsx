"use client";

import { useState } from "react";
import { DISCIPLINES } from "@/data/company";

export default function DisciplinesSection() {
  const [selectedId, setSelectedId] = useState<string>(DISCIPLINES[0].id);
  const active = DISCIPLINES.find((d) => d.id === selectedId) ?? DISCIPLINES[0];

  return (
    <section
      id="disciplines"
      className="bg-surface-ice blueprint-grid-light py-14 sm:py-20 border-b border-surface-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-navy-accent">
            ENGINEERING WORKBENCH
          </span>
          <h2 className="font-brand text-3xl sm:text-4xl font-bold text-navy-base">
            7 Core Civil Engineering Disciplines
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Select a discipline to inspect technical deliverables, applicable IS/IRC codes, and consultancy scope.
          </p>
        </div>

        {/* Responsive Tab Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {DISCIPLINES.map((d) => {
            const isActive = d.id === active.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                className={`text-left rounded-xl border p-3 transition-all ${
                  isActive
                    ? "bg-navy-base text-white border-cad-cyan shadow-lg"
                    : "bg-white text-navy-base border-surface-line hover:border-navy-accent"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] font-semibold ${
                    isActive ? "text-cad-sky" : "text-navy-accent"
                  }`}
                >
                  {d.code}
                </span>
                <span className="block text-xs sm:text-sm font-semibold mt-0.5 leading-snug">
                  {d.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Discipline Detail Card */}
        <div className="rounded-2xl bg-white border border-surface-line shadow-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy-base text-cad-sky font-mono text-xs font-bold">
                {active.code}
              </span>
              <h3 className="font-brand text-2xl sm:text-3xl font-bold text-navy-base">
                {active.title}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {active.summary}
            </p>
            <div className="pt-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                Applicable Codes &amp; Standards
              </span>
              <div className="flex flex-wrap gap-2">
                {active.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded-md bg-surface-ice border border-surface-line px-2.5 py-1 font-mono text-xs text-navy-base font-medium"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-surface-ice border border-surface-line p-5 space-y-3">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-navy-accent">
              KEY DELIVERABLES
            </span>
            <ul className="space-y-2.5">
              {active.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-navy-base font-medium">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cad-cyan shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
