"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroMasterplan from "@/components/HeroMasterplan";
import DisciplinesSection from "@/components/DisciplinesSection";
import WorkflowSection from "@/components/WorkflowSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 4500);
  }, []);

  return (
    <div className={motionEnabled ? "" : "motion-paused"}>
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl bg-navy-base border border-cad-sky/40 text-white px-4 py-3 shadow-2xl transition-all"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cad-cyan/20 text-cad-sky text-xs font-mono font-bold">
              &#10003;
            </span>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-100">
              {toastMessage}
            </p>
          </div>
        </div>
      )}

      <Navbar
        motionEnabled={motionEnabled}
        onToggleMotion={() => setMotionEnabled((prev) => !prev)}
      />

      <main id="top">
        <HeroMasterplan />
        <DisciplinesSection />
        <WorkflowSection />
        <ContactSection onNotify={handleNotify} />
      </main>

      <Footer />
    </div>
  );
}
