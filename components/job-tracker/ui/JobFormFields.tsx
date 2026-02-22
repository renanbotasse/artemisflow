import type { Dispatch, SetStateAction } from "react";

import { PHASES, normalizeStatus } from "@/lib/domain/jobs";
import type { JobFormState } from "@/components/job-tracker/model";
import { FormPhaseFields } from "@/components/job-tracker/ui/FormPhaseFields";

type JobFormFieldsProps = {
  state: JobFormState;
  setState: Dispatch<SetStateAction<JobFormState>>;
  variant: "dark" | "light";
};

export function JobFormFields({ state, setState, variant }: JobFormFieldsProps): JSX.Element {
  const labelClass =
    variant === "dark"
      ? "grid gap-1 text-[0.93rem] font-semibold text-[#95a9cb]"
      : "grid gap-1 text-[0.78rem] font-bold text-[#7f91ac]";

  const inputClass =
    variant === "dark"
      ? "w-full rounded-[18px] border border-[rgba(142,161,194,0.56)] bg-[rgba(9,23,53,0.72)] px-3.5 py-3 text-[#edf4ff] transition duration-150 placeholder:text-[#8ea2c5] focus:border-[#38bdf8] focus:outline-none focus:ring-4 focus:ring-[rgba(56,189,248,0.2)]"
      : "w-full rounded-xl border border-[#d6dfed] bg-white px-3 py-2.5 text-[#1a2843] transition duration-150 placeholder:text-[#99abc3] focus:border-[#38bdf8] focus:outline-none focus:ring-4 focus:ring-[rgba(56,189,248,0.16)]";

  return (
    <>
      <label className={labelClass}>
        Company *
        <input
          className={inputClass}
          required
          value={state.company}
          onChange={(event) => setState((prev) => ({ ...prev, company: event.target.value }))}
        />
      </label>

      <label className={labelClass}>
        Role *
        <input
          className={inputClass}
          required
          value={state.position}
          onChange={(event) => setState((prev) => ({ ...prev, position: event.target.value }))}
        />
      </label>

      <label className={labelClass}>
        Contact
        <input className={inputClass} value={state.contact} onChange={(event) => setState((prev) => ({ ...prev, contact: event.target.value }))} />
      </label>

      <label className={labelClass}>
        City / Country
        <input className={inputClass} value={state.location} onChange={(event) => setState((prev) => ({ ...prev, location: event.target.value }))} />
      </label>

      <label className={labelClass}>
        Link
        <input
          className={inputClass}
          value={state.url}
          onChange={(event) => setState((prev) => ({ ...prev, url: event.target.value }))}
          placeholder="https://..."
        />
      </label>

      <label className={labelClass}>
        Date
        <input
          className={inputClass}
          type="date"
          value={state.applicationDate}
          onChange={(event) => setState((prev) => ({ ...prev, applicationDate: event.target.value }))}
        />
      </label>

      <label className={labelClass}>
        Salary range
        <input
          className={inputClass}
          value={state.salaryRange}
          onChange={(event) => setState((prev) => ({ ...prev, salaryRange: event.target.value }))}
        />
      </label>

      <label className={labelClass}>
        Phase
        <select
          className={inputClass}
          value={state.status}
          onChange={(event) => setState((prev) => ({ ...prev, status: normalizeStatus(event.target.value) }))}
        >
          {PHASES.map((phase) => (
            <option key={phase.id} value={phase.id}>
              {phase.label}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Notes
        <textarea
          className={inputClass}
          rows={3}
          value={state.notes}
          onChange={(event) => setState((prev) => ({ ...prev, notes: event.target.value }))}
        />
      </label>

      <FormPhaseFields state={state} setState={setState} variant={variant} />
    </>
  );
}
