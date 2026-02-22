import type { Dispatch, FormEvent, SetStateAction } from "react";

import { phaseLabel } from "@/lib/domain/jobs";
import type { JobFormState } from "@/components/job-tracker/model";
import { JobFormFields } from "@/components/job-tracker/ui/JobFormFields";

type JobFormModalProps = {
  isOpen: boolean;
  formState: JobFormState;
  setFormState: Dispatch<SetStateAction<JobFormState>>;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

export function JobFormModal({ isOpen, formState, setFormState, onClose, onSubmit }: JobFormModalProps): JSX.Element | null {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-stretch justify-end">
      <div className="absolute inset-0 bg-[rgba(4,10,28,0.62)] backdrop-blur-[2px]" onClick={onClose} />
      <section className="relative h-screen w-[min(50vw,860px)] max-w-[calc(100vw-14px)] overflow-y-auto border-l border-[rgba(126,145,178,0.45)] bg-[radial-gradient(circle_at_88%_8%,rgba(56,189,248,0.15)_0%,transparent_34%),radial-gradient(circle_at_8%_95%,rgba(168,85,247,0.12)_0%,transparent_30%),linear-gradient(160deg,#081330,#0a1d46)] px-5 py-5 shadow-[-24px_0_48px_rgba(2,8,22,0.5)] max-[700px]:w-screen max-[700px]:max-w-screen">
        <header className="flex items-center justify-between gap-3 border-b border-[rgba(138,157,189,0.24)] pb-3.5">
          <h2 className="m-0 text-[clamp(1.65rem,3vw,2.35rem)] tracking-[-0.01em] text-[#e8f0ff]">{`Add new job in ${phaseLabel(formState.status)}`}</h2>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-xl border border-[rgba(146,165,196,0.58)] bg-[rgba(10,24,54,0.8)] text-[2rem] leading-none text-[#dce8ff] transition-colors hover:bg-[rgba(16,33,69,0.94)]"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <form className="mt-4 grid gap-3.5" onSubmit={(event) => void onSubmit(event)}>
          <JobFormFields state={formState} setState={setFormState} variant="dark" />

          <footer className="sticky bottom-0 -mx-5 -mb-5 mt-1.5 flex gap-2.5 border-t border-[rgba(133,153,188,0.24)] bg-[linear-gradient(180deg,rgba(8,20,47,0.72)_0%,rgba(8,20,47,0.95)_36%)] px-5 pb-5 pt-4 max-[700px]:-mx-4 max-[700px]:-mb-4 max-[700px]:px-4 max-[700px]:pb-4">
            <button
              type="submit"
              className="rounded-[14px] border border-[var(--phase-accent)] bg-[var(--phase-accent)] px-4 py-3 text-sm font-bold text-[#f8fcf5] transition-colors hover:bg-[var(--phase-accent-strong)]"
            >
              Save
            </button>
            <button
              type="button"
              className="rounded-[14px] border border-[rgba(142,161,194,0.56)] bg-[rgba(9,23,53,0.72)] px-4 py-3 text-sm font-bold text-[#dce8ff] transition-colors hover:bg-[rgba(16,33,69,0.94)]"
              onClick={onClose}
            >
              Cancel
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
