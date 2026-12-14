import { WORKFLOW_PHASES } from "@/data/company";

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="bg-navy-base blueprint-grid-dark text-white py-14 sm:py-20 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cad-sky">
            EXECUTION METHODOLOGY
          </span>
          <h2 className="font-brand text-3xl sm:text-4xl font-bold text-white">
            4-Phase Project Delivery Workflow
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Structured engineering governance from initial DGPS field survey to Good-for-Construction (GFC) drawings and site QA/QC.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_PHASES.map((phase) => (
            <div
              key={phase.step}
              className="rounded-2xl bg-navy-card/90 border border-white/10 p-6 space-y-3 hover:border-cad-sky/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cad-cyan bg-navy-deep px-2.5 py-1 rounded-md border border-cad-sky/25">
                  PHASE {phase.step}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {phase.duration}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white leading-snug">
                {phase.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
