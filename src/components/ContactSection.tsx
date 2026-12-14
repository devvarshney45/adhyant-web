"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import { COMPANY_INFO, DISCIPLINES } from "@/data/company";

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export default function ContactSection({ onNotify }: ContactSectionProps) {
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    clientName: "",
    organization: "",
    phone: "",
    email: "",
    discipline: DISCIPLINES[0].title,
    location: "",
    details: "",
  });

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`${label} copied to clipboard: ${value}`);
    } catch {
      onNotify(`Could not copy ${label}.`);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.clientName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      onNotify("Please fill in your name, phone number, and email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }
      onNotify(data.message || "Project inquiry submitted successfully!");
      setFormData({
        clientName: "",
        organization: "",
        phone: "",
        email: "",
        discipline: DISCIPLINES[0].title,
        location: "",
        details: "",
      });
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to submit inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-surface-ice blueprint-grid-light py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Corporate Contact Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-white border border-surface-line shadow-lg p-6 sm:p-7 space-y-5">
              <div className="pb-4 border-b border-surface-line flex flex-wrap items-center justify-between gap-4">
                <Image
                  src="/images/logo.jpeg"
                  alt="Adyant Buildtech LLP Logo"
                  width={150}
                  height={56}
                  className="h-12 sm:h-14 w-auto object-contain block"
                />
                <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-surface-ice border border-surface-line text-navy-base font-semibold">
                  CORPORATE DESK
                </span>
              </div>

              <div>
                <h2 className="font-brand text-2xl font-bold text-navy-base">
                  {COMPANY_INFO.displayName}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {COMPANY_INFO.description}
                </p>
              </div>

              <div className="space-y-3.5 pt-1">
                {/* Mobile */}
                <div className="rounded-xl bg-surface-ice border border-surface-line p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Mobile / Direct Desk
                    </span>
                    <a
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="text-sm sm:text-base font-bold text-navy-base hover:text-navy-accent transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.phone, "Mobile number")}
                    className="shrink-0 rounded-lg border border-surface-line bg-white hover:bg-navy-base hover:text-white text-navy-base px-3 py-1.5 text-[11px] font-mono font-medium transition-colors"
                  >
                    Copy
                  </button>
                </div>

                {/* Email */}
                <div className="rounded-xl bg-surface-ice border border-surface-line p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Official Email
                    </span>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm sm:text-base font-bold text-navy-base hover:text-navy-accent transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.email, "Email address")}
                    className="shrink-0 rounded-lg border border-surface-line bg-white hover:bg-navy-base hover:text-white text-navy-base px-3 py-1.5 text-[11px] font-mono font-medium transition-colors"
                  >
                    Copy
                  </button>
                </div>

                {/* Registered Address */}
                <div className="rounded-xl bg-surface-ice border border-surface-line p-3.5 space-y-1">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Registered Office Address
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-navy-base leading-relaxed">
                    {COMPANY_INFO.fullAddress}
                  </p>
                </div>

                {/* Registration Identifiers */}
                <div className="rounded-xl bg-surface-ice border border-surface-line p-3.5 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-slate-500">LLP ID</span>
                    <span className="font-mono font-semibold text-navy-base">{COMPANY_INFO.llpId}</span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-slate-500">GSTIN</span>
                    <span className="font-mono font-semibold text-navy-base">{COMPANY_INFO.gst}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Project Inquiry Form -> Google Sheets */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-surface-line shadow-lg p-6 sm:p-8">
              <div className="mb-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-navy-accent">
                  START A TECHNICAL DISCUSSION
                </span>
                <h3 className="font-brand text-2xl sm:text-3xl font-bold text-navy-base mt-1">
                  Project &amp; Consultancy Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Share your project requirements. Submissions are logged directly to our Google Sheets project tracker.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-client" className="block text-xs font-semibold text-navy-base mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="inq-client"
                      type="text"
                      required
                      value={formData.clientName}
                      onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full rounded-xl border border-surface-line bg-surface-ice px-3.5 py-2.5 text-sm text-navy-base focus:border-cad-cyan focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-org" className="block text-xs font-semibold text-navy-base mb-1.5">
                      Organization / Department
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. PWD / Private Developer"
                      className="w-full rounded-xl border border-surface-line bg-surface-ice px-3.5 py-2.5 text-sm text-navy-base focus:border-cad-cyan focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-phone" className="block text-xs font-semibold text-navy-base mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl border border-surface-line bg-surface-ice px-3.5 py-2.5 text-sm text-navy-base focus:border-cad-cyan focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-email" className="block text-xs font-semibold text-navy-base mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-surface-line bg-surface-ice px-3.5 py-2.5 text-sm text-navy-base focus:border-cad-cyan focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-discipline" className="block text-xs font-semibold text-navy-base mb-1.5">
                      Primary Discipline *
                    </label>
                    <select
                      id="inq-discipline"
                      value={formData.discipline}
                      onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                      className="w-full rounded-xl border border-surface-line bg-surface-ice px-3.5 py-2.5 text-sm text-navy-base focus:border-cad-cyan focus:bg-white focus:outline-none"
                    >
                      {DISCIPLINES.map((d) => (
                        <option key={d.id} value={d.title}>
                          {d.code}. {d.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inq-location" className="block text-xs font-semibold text-navy-base mb-1.5">
                      Project Location
                    </label>
                    <input
                      id="inq-location"
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="City / District / State"
                      className="w-full rounded-xl border border-surface-line bg-surface-ice px-3.5 py-2.5 text-sm text-navy-base focus:border-cad-cyan focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-details" className="block text-xs font-semibold text-navy-base mb-1.5">
                    Project Scope &amp; Requirements
                  </label>
                  <textarea
                    id="inq-details"
                    rows={4}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="Describe site area, survey/DPR scope, timeline, or tender requirements..."
                    className="w-full rounded-xl border border-surface-line bg-surface-ice px-3.5 py-2.5 text-sm text-navy-base focus:border-cad-cyan focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-navy-base hover:bg-navy-elevated disabled:opacity-60 text-white px-6 py-3 text-sm font-semibold shadow-md transition-colors"
                >
                  {submitting ? "Submitting to Google Sheets..." : "Submit Project Inquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
