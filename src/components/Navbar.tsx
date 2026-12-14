"use client";

import { useState } from "react";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/company";

interface NavbarProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

const NAV_LINKS = [
  { href: "#masterplan", label: "Masterplan" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#workflow", label: "Workflow" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ motionEnabled, onToggleMotion }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-navy-deep/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Identity */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 group focus:outline-none"
        >
          <div className="bg-white rounded-lg px-2 py-1 sm:px-2.5 sm:py-1.5 border border-surface-line shadow-sm shrink-0 flex items-center justify-center">
            <Image
              src="/images/logo.jpeg"
              alt="Adyant Buildtech LLP Logo"
              width={120}
              height={40}
              className="h-7 sm:h-10 w-auto object-contain block"
              priority
            />
          </div>
          <div className="min-w-0">
            <span className="block font-brand font-bold tracking-wide text-white text-xs sm:text-lg lg:text-xl leading-tight truncate">
              {COMPANY_INFO.name}
            </span>
            <span className="hidden sm:block font-mono text-[10px] tracking-widest uppercase text-cad-sky/90 truncate">
              {COMPANY_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation & Controls */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-5 shrink-0">
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 lg:gap-6 text-xs font-medium tracking-wide uppercase text-slate-200"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-cad-sky transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionEnabled}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-cad-sky/35 bg-navy-card px-2.5 sm:px-3 py-2 text-[11px] font-mono font-medium text-white hover:bg-navy-elevated transition-colors whitespace-nowrap"
            title="Pause or resume 2D engineering animations"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                motionEnabled ? "bg-cad-cyan animate-pulse" : "bg-slate-400"
              }`}
            />
            <span>Motion: {motionEnabled ? "ON" : "OFF"}</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-white text-navy-base hover:bg-surface-ice px-3 sm:px-3.5 py-2 text-xs font-semibold shadow-sm transition-colors whitespace-nowrap"
          >
            Project Inquiry
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-white/15 bg-navy-card p-2 text-slate-200 hover:bg-navy-elevated hover:text-white transition-colors"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-navy-deep/98 px-4 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium uppercase tracking-wide text-slate-200 hover:bg-navy-card hover:text-cad-sky transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionEnabled}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-cad-sky/35 bg-navy-card px-3 py-2.5 text-xs font-mono font-medium text-white hover:bg-navy-elevated transition-colors"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  motionEnabled ? "bg-cad-cyan animate-pulse" : "bg-slate-400"
                }`}
              />
              <span>Motion: {motionEnabled ? "ON" : "OFF"}</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center rounded-lg bg-white text-navy-base hover:bg-surface-ice px-4 py-2.5 text-xs font-semibold shadow-sm transition-colors"
            >
              Project Inquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
