import { PHASES, phaseLabel } from "@/lib/domain/jobs";
import type { JobStatus } from "@/lib/domain/jobs";
import { PhaseIcon } from "@/components/job-tracker/ui/PhaseIcon";

type JobsSidebarProps = {
  activePhase: JobStatus;
  countByPhase: (phase: JobStatus) => number;
  onOpenForm: () => void;
  onExportCsv: () => void;
  onSelectPhase: (phase: JobStatus) => void;
};

export function JobsSidebar({ activePhase, countByPhase, onOpenForm, onExportCsv, onSelectPhase }: JobsSidebarProps): JSX.Element {
  return (
    <aside className="flex flex-col gap-4 border-b border-[rgba(255,255,255,0.08)] bg-[#020a26] px-4 py-5 text-[#dce7f6] shadow-[inset_-1px_0_0_rgba(89,108,142,0.2)] md:border-b-0 md:border-r md:border-[rgba(82,99,132,0.35)]">
      <div className="flex items-center gap-3">
        <span className="h-[52px] w-[52px] overflow-hidden rounded-[14px] border border-[rgba(129,147,178,0.26)] shadow-[0_8px_22px_rgba(3,9,26,0.42)]">
          <img src="/artemisflow-icon.png" alt="ArtemisFlow" className="block h-full w-full object-cover" />
        </span>
        <div>
          <strong className="block text-[1.7rem] leading-none tracking-[-0.02em]">ArtemisFlow</strong>
          <p className="mt-1 text-[0.76rem] text-[#8ea0bd]">Local tracker without login</p>
        </div>
      </div>

      <section className="grid gap-2.5">
        <button
          type="button"
          className="flex items-center gap-3 rounded-[18px] border border-[#10b981] bg-[#10b981] px-3 py-2.5 text-left text-[#effff8] shadow-[0_10px_26px_rgba(16,185,129,0.26)] transition-colors hover:bg-[#0fa876]"
          onClick={onOpenForm}
        >
          <span className="text-[1.45rem] leading-none">+</span>
          <span className="grid gap-[0.06rem]">
            <span className="text-[0.94rem] font-extrabold">Add job</span>
            <span className="text-[0.7rem] opacity-90">in {phaseLabel(activePhase)}</span>
          </span>
        </button>
        <button
          type="button"
          className="w-full rounded-[10px] border border-[#2c4269] bg-[#15284a] px-3 py-2 text-left text-[0.95rem] text-[#dce7fa] transition-colors hover:bg-[#1a3158]"
          onClick={onExportCsv}
        >
          Export CSV
        </button>
        <p className="mt-0.5 text-[0.72rem] leading-[1.4] text-[#95a8c6]">
        Take your data with you. One-click CSV export.
        </p>
      </section>

      <section className="relative flex-1 overflow-hidden rounded-[18px] border border-[rgba(116,136,170,0.22)] bg-[linear-gradient(180deg,rgba(2,10,38,0.46)_0%,rgba(2,10,38,0.62)_48%,rgba(2,10,38,0.82)_100%),url('/artemisflow-bg.png')] bg-cover bg-[center_42%] p-[0.92rem]">
        <h2 className="mb-3.5 text-[0.74rem] font-bold uppercase tracking-[0.06em] text-[#7286a8]">Journey</h2>
        <nav className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {PHASES.map((phase) => {
            const isActive = activePhase === phase.id;
            const count = countByPhase(phase.id);

            return (
              <button
                key={phase.id}
                type="button"
                className={`flex items-center justify-between gap-3 rounded-[14px] border px-[0.68rem] py-[0.58rem] text-[0.82rem] transition-colors ${
                  isActive
                    ? "border-[var(--phase-accent)] bg-[rgba(16,33,60,0.7)] text-[#f3f8ff] shadow-[inset_4px_0_0_var(--phase-accent)]"
                    : "border-[rgba(126,145,178,0.13)] bg-[rgba(7,20,47,0.26)] text-[#95a7c5] hover:bg-[rgba(120,144,182,0.24)]"
                }`}
                onClick={() => onSelectPhase(phase.id)}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className={`grid h-5 w-5 place-items-center ${isActive ? "text-[var(--phase-accent)]" : ""}`}>
                    <PhaseIcon status={phase.id} />
                  </span>
                  <span>{phase.label}</span>
                </span>
                <span
                  className={`min-w-[34px] rounded-full border px-[0.42rem] py-[0.2rem] text-center text-[0.72rem] font-bold ${
                    isActive
                      ? "border-transparent bg-[var(--phase-accent-soft)] text-[var(--phase-accent)]"
                      : "border-[rgba(137,157,190,0.2)] bg-[rgba(120,139,169,0.22)] text-[#aebede]"
                  }`}
                >
                  {count || ""}
                </span>
              </button>
            );
          })}
        </nav>
      </section>

      <p className="m-0 text-[0.74rem] leading-[1.35] text-[#93a5c2]">
      Private by design. No login required.
      </p>
    </aside>
  );
}
