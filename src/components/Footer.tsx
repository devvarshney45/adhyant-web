import { COMPANY_INFO } from "@/data/company";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300 border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-brand text-lg font-bold text-white">
            {COMPANY_INFO.name}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {COMPANY_INFO.shortAddress} &middot; {COMPANY_INFO.email} &middot; {COMPANY_INFO.phone}
          </p>
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          &copy; 2026 {COMPANY_INFO.displayName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
