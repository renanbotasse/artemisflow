import type { Dispatch, SetStateAction } from "react";

import { PHASES, normalizeStatus, phaseLabel } from "@/lib/domain/jobs";
import type { Job, JobStatus } from "@/lib/domain/jobs";
import { formatDate, type JobFormState } from "@/components/job-tracker/model";
import { JobFormFields } from "@/components/job-tracker/ui/JobFormFields";
import { PhaseSpecificDetails } from "@/components/job-tracker/ui/PhaseSpecificDetails";

type DetailsDrawerProps = {
  isOpen: boolean;
  job: Job | null;
  isEditing: boolean;
  isLocked: boolean;
  detailsFormState: JobFormState;
  setDetailsFormState: Dispatch<SetStateAction<JobFormState>>;
  onClose: () => void;
  onStartEdit: (job: Job) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => Promise<void>;
  onDelete: (jobId: string) => Promise<void>;
  onMovePhase: (jobId: string, nextPhase: JobStatus) => Promise<void>;
  lockMessage: (status: JobStatus) => string;
};

export function DetailsDrawer({
  isOpen,
  job,
  isEditing,
  isLocked,
  detailsFormState,
  setDetailsFormState,
  onClose,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  onMovePhase,
  lockMessage
}: DetailsDrawerProps): JSX.Element | null {
  if (!isOpen || !job) return null;

  const reversedEvents = [...job.events].reverse();

  return (
    <div className="fixed inset-0 z-[110]">
      <div className="absolute inset-0 bg-[rgba(12,19,11,0.5)]" onClick={onClose} />
      <aside className="absolute right-0 top-0 grid h-screen w-[min(660px,100vw)] grid-rows-[auto_1fr_auto] border-l border-[#dbe3ef] bg-[#f6f8fb] shadow-[-16px_0_34px_rgba(14,24,36,0.14)]">
        <header className="flex items-center justify-between gap-4 border-b border-[#e1e7f1] bg-[#f8fafd] px-4 py-4">
          <h2 className="m-0 text-[clamp(1.22rem,2vw,1.85rem)] leading-[1.08] text-[#16213a]">Job Details</h2>
          <button
            type="button"
            className="grid h-[34px] w-[34px] place-items-center rounded-[10px] border border-transparent bg-transparent text-[1.5rem] leading-none text-[#202a41]"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <section className="grid gap-4 overflow-y-auto p-4 max-[700px]:p-4">
          {!isEditing ? (
            <>
              <div className="grid gap-1.5">
                <p className="m-0 text-[0.8rem] font-bold text-[#90a4be]">Updated on {formatDate(job.updatedAt || job.createdAt)}</p>
                <h3 className="m-0 text-[clamp(1.62rem,2.45vw,2.12rem)] leading-[1.05] text-[#131f39]">{job.position || "-"}</h3>
                <p className="m-0 text-base leading-[1.2] text-[#495a75]">{[job.company, job.location].filter(Boolean).join(" • ") || "-"}</p>
              </div>

              {isLocked && (
                <p className="m-0 rounded-[14px] border border-[#f2c5c5] bg-[#fff0f0] px-3 py-2.5 text-[0.82rem] text-[#9a4141]">
                  {lockMessage(job.status)}
                </p>
              )}

              <div className="grid gap-3">
                <h4 className="m-0 text-[0.8rem] font-extrabold uppercase tracking-[0.07em] text-[#8fa1ba]">Move to phase</h4>
                <div className="flex flex-wrap gap-2.5">
                  {PHASES.map((phase) => {
                    const isActive = job.status === phase.id;
                    return (
                      <button
                        key={phase.id}
                        type="button"
                        className={`rounded-full border px-3.5 py-1.5 text-[0.84rem] font-bold transition-colors ${
                          isActive
                            ? "cursor-default border-[#21a3e9] bg-[#21a3e9] text-white"
                            : "border-[#d1dae6] bg-[#f7f9fc] text-[#24344e] hover:bg-[#eef3fa]"
                        }`}
                        disabled={isActive}
                        onClick={() => void onMovePhase(job.id, phase.id)}
                      >
                        {phase.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 max-[700px]:grid-cols-1">
                <div className="rounded-[14px] border border-[#e2e8f0] bg-[#f2f5fa] p-3">
                  <strong className="mb-1 block text-[0.76rem] uppercase tracking-[0.045em] text-[#9aaac1]">Number</strong>
                  <span className="block text-base font-bold leading-[1.12] text-[#17233f]">{job.sequence || "-"}</span>
                </div>
                <div className="rounded-[14px] border border-[#e2e8f0] bg-[#f2f5fa] p-3">
                  <strong className="mb-1 block text-[0.76rem] uppercase tracking-[0.045em] text-[#9aaac1]">Current phase</strong>
                  <span className="block text-base font-bold leading-[1.12] text-[#17233f]">{phaseLabel(job.status)}</span>
                </div>
                <div className="rounded-[14px] border border-[#e2e8f0] bg-[#f2f5fa] p-3">
                  <strong className="mb-1 block text-[0.76rem] uppercase tracking-[0.045em] text-[#9aaac1]">Contact</strong>
                  <span className="block text-base font-bold leading-[1.12] text-[#17233f]">{job.contact || "-"}</span>
                </div>
                <div className="rounded-[14px] border border-[#e2e8f0] bg-[#f2f5fa] p-3">
                  <strong className="mb-1 block text-[0.76rem] uppercase tracking-[0.045em] text-[#9aaac1]">Salary range</strong>
                  <span className="block text-base font-bold leading-[1.12] text-[#17233f]">{job.salaryRange || "-"}</span>
                </div>
              </div>

              <PhaseSpecificDetails job={job} />

              <div className="grid gap-3">
                <h4 className="m-0 flex items-center gap-2.5 text-[0.95rem] text-[#151f37]">
                  <span className="grid w-[19px] place-items-center text-[1.08rem] font-bold text-[#1ea2e7]">≡</span>
                  Notes
                </h4>
                <div className="rounded-2xl border border-[#e2e8f0] bg-[#f2f5fa] px-3.5 py-3">
                  <p className={`m-0 whitespace-pre-wrap text-[0.92rem] leading-[1.45] ${job.notes ? "text-[#24344e]" : "italic text-[#5d6e88]"}`}>
                    {job.notes || "No notes recorded."}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-1.5">
                <p className="m-0 text-[0.8rem] font-bold text-[#90a4be]">Editing in panel</p>
                <h3 className="m-0 text-[clamp(1.62rem,2.45vw,2.12rem)] leading-[1.05] text-[#131f39]">
                  {detailsFormState.position || "Edit job"}
                </h3>
                <p className="m-0 text-base leading-[1.2] text-[#495a75]">Number #{job.sequence || "-"}</p>
              </div>

              <form
                className="grid gap-2.5"
                onSubmit={(event) => {
                  event.preventDefault();
                  void onSaveEdit();
                }}
              >
                <JobFormFields state={detailsFormState} setState={setDetailsFormState} variant="light" />
              </form>
            </>
          )}

          <div className="grid gap-3">
            <h4 className="m-0 flex items-center gap-2.5 text-[0.95rem] text-[#151f37]">
              <span className="grid w-[19px] place-items-center text-[1.08rem] font-bold text-[#1ea2e7]">↻</span>
              History
            </h4>
            <ul className="m-0 grid list-none gap-3.5 p-0">
              {reversedEvents.map((event, index) => {
                const statusChange = event.changes?.status;
                const hasStatusTransition = Boolean(statusChange && (statusChange.from || statusChange.to));
                const fromStatus = hasStatusTransition ? phaseLabel(normalizeStatus(statusChange?.from || "application")) : "";
                const toStatus = hasStatusTransition ? phaseLabel(normalizeStatus(statusChange?.to || "application")) : "";

                const fallbackMessage =
                  event.type === "created"
                    ? `Job created${job.contact ? ` by ${job.contact}` : ""}`
                    : event.type === "deleted"
                      ? "Job deleted"
                      : Object.keys(event.changes || {}).length > 0
                        ? `Fields changed: ${Object.keys(event.changes || {}).join(", ")}`
                        : "Change recorded";

                const isLatest = index === 0;
                const isLast = index === reversedEvents.length - 1;

                return (
                  <li key={event.id} className="relative pl-7">
                    {!isLast && <span className="absolute bottom-[-1rem] left-[0.45rem] top-[0.55rem] w-[2px] bg-[#d4deeb]" />}
                    <span
                      className={`absolute left-[0.1rem] top-[0.35rem] h-[0.72rem] w-[0.72rem] rounded-full border-2 border-[#f6f8fb] ${
                        isLatest ? "bg-[#21a3e9] shadow-[0_0_0_4px_rgba(33,163,233,0.2)]" : "bg-[#c5d2e4]"
                      }`}
                    />

                    <div className="grid gap-1">
                      <p className="m-0 text-[0.78rem] font-bold text-[#90a4be]">{formatDate(event.timestamp)}</p>
                      <p className="m-0 text-[0.9rem] leading-[1.35] text-[#2b3a53]">
                        {hasStatusTransition ? (
                          <>
                            Status changed: <span className="font-bold text-[#1ea2e7]">{fromStatus}</span> {"->"}{" "}
                            <span className="font-bold text-[#1ea2e7]">{toStatus}</span>
                          </>
                        ) : (
                          fallbackMessage
                        )}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <footer className="flex gap-2.5 border-t border-[#e1e7f1] bg-[#f8fafd] px-4 pb-4 pt-3">
          {isEditing ? (
            <>
              <button
                type="button"
                className="flex-1 rounded-xl border border-[#1ea2e7] bg-[#1ea2e7] px-4 py-3 text-[0.9rem] font-bold text-[#f6fbff] shadow-[0_8px_16px_rgba(30,162,231,0.23)] transition-colors hover:bg-[#0f8ecc]"
                onClick={() => void onSaveEdit()}
              >
                Save changes
              </button>
              <button
                type="button"
                className="min-w-[112px] rounded-xl border border-[#d5deec] bg-white px-4 py-3 text-[0.9rem] font-bold text-[#223450] transition-colors hover:bg-[#f2f6fc]"
                onClick={onCancelEdit}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="flex-1 rounded-xl border border-[#1ea2e7] bg-[#1ea2e7] px-4 py-3 text-[0.9rem] font-bold text-[#f6fbff] shadow-[0_8px_16px_rgba(30,162,231,0.23)] transition-colors hover:bg-[#0f8ecc] disabled:cursor-not-allowed disabled:opacity-55"
                disabled={isLocked}
                title={isLocked ? lockMessage(job.status) : "Edit in panel"}
                onClick={() => onStartEdit(job)}
              >
                Edit
              </button>
              <button
                type="button"
                className="min-w-[112px] rounded-xl border border-[#eabdbd] bg-[#fff7f7] px-4 py-3 text-[0.9rem] font-bold text-[#f43f5e] transition-colors hover:bg-[#ffecec] disabled:cursor-not-allowed disabled:opacity-55"
                disabled={isLocked}
                title={isLocked ? lockMessage(job.status) : "Delete"}
                onClick={() => void onDelete(job.id)}
              >
                Delete
              </button>
            </>
          )}
        </footer>
      </aside>
    </div>
  );
}
