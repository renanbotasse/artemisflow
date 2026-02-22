import type { Dispatch, SetStateAction } from "react";

import { normalizeTechInterview } from "@/lib/domain/jobs";
import type { JobFormState } from "@/components/job-tracker/model";

type FormPhaseFieldsProps = {
  state: JobFormState;
  setState: Dispatch<SetStateAction<JobFormState>>;
  variant: "dark" | "light";
};

export function FormPhaseFields({ state, setState, variant }: FormPhaseFieldsProps): JSX.Element | null {
  const blockClass =
    variant === "dark"
      ? "grid gap-2.5 rounded-[18px] border border-[rgba(133,153,188,0.34)] bg-[rgba(9,24,54,0.72)] p-3.5"
      : "grid gap-2.5 rounded-[14px] border border-[#dce5f2] bg-[#f2f6fb] p-3";
  const titleClass = variant === "dark" ? "m-0 text-base text-[#dce8ff]" : "m-0 text-[0.9rem] text-[#1a2842]";
  const labelClass =
    variant === "dark"
      ? "grid gap-1 text-[0.93rem] font-semibold text-[#95a9cb]"
      : "grid gap-1 text-[0.78rem] font-bold text-[#7f91ac]";
  const inputClass =
    variant === "dark"
      ? "w-full rounded-[18px] border border-[rgba(142,161,194,0.56)] bg-[rgba(9,23,53,0.72)] px-3.5 py-3 text-[#edf4ff] transition duration-150 placeholder:text-[#8ea2c5] focus:border-[#38bdf8] focus:outline-none focus:ring-4 focus:ring-[rgba(56,189,248,0.2)]"
      : "w-full rounded-xl border border-[#d6dfed] bg-white px-3 py-2.5 text-[#1a2843] transition duration-150 placeholder:text-[#99abc3] focus:border-[#38bdf8] focus:outline-none focus:ring-4 focus:ring-[rgba(56,189,248,0.16)]";

  if (state.status === "hr_interview") {
    return (
      <div className={blockClass}>
        <h4 className={titleClass}>HR Interview</h4>
        <label className={labelClass}>
          Date and Time
          <input
            className={inputClass}
            type="datetime-local"
            value={state.hrInterview.dateTime}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                hrInterview: { ...prev.hrInterview, dateTime: event.target.value }
              }))
            }
          />
        </label>
        <label className={labelClass}>
          Interview Link
          <input
            className={inputClass}
            value={state.hrInterview.link}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                hrInterview: { ...prev.hrInterview, link: event.target.value }
              }))
            }
          />
        </label>
        <label className={labelClass}>
          Participant
          <input
            className={inputClass}
            value={state.hrInterview.participant}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                hrInterview: { ...prev.hrInterview, participant: event.target.value }
              }))
            }
          />
        </label>
      </div>
    );
  }

  if (state.status === "tech_interview") {
    return (
      <div className={blockClass}>
        <h4 className={titleClass}>Tech Interview</h4>
        <label className={labelClass}>
          Date and Time
          <input
            className={inputClass}
            type="datetime-local"
            value={state.techInterview.dateTime}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                techInterview: { ...prev.techInterview, dateTime: event.target.value }
              }))
            }
          />
        </label>
        <label className={labelClass}>
          Interview Link
          <input
            className={inputClass}
            value={state.techInterview.link}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                techInterview: { ...prev.techInterview, link: event.target.value }
              }))
            }
          />
        </label>
        <label className={labelClass}>
          Participants
          <input
            className={inputClass}
            value={state.techInterview.participants}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                techInterview: { ...prev.techInterview, participants: event.target.value }
              }))
            }
          />
        </label>
        <label className={labelClass}>
          Tech Interview Type
          <select
            className={inputClass}
            value={state.techInterview.mode}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                techInterview: {
                  ...prev.techInterview,
                  mode: normalizeTechInterview({ mode: event.target.value }).mode
                }
              }))
            }
          >
            <option value="">Select</option>
            <option value="conversation">Conversation</option>
            <option value="live_code">Live Coding</option>
            <option value="challenge_test">Challenge Test</option>
          </select>
        </label>
      </div>
    );
  }

  if (state.status === "other_interview") {
    return (
      <div className={blockClass}>
        <h4 className={titleClass}>Other Interview</h4>
        <label className={labelClass}>
          Date and Time
          <input
            className={inputClass}
            type="datetime-local"
            value={state.otherInterview.dateTime}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                otherInterview: { ...prev.otherInterview, dateTime: event.target.value }
              }))
            }
          />
        </label>
        <label className={labelClass}>
          Link
          <input
            className={inputClass}
            value={state.otherInterview.link}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                otherInterview: { ...prev.otherInterview, link: event.target.value }
              }))
            }
          />
        </label>
        <label className={labelClass}>
          Notes
          <textarea
            className={inputClass}
            rows={3}
            value={state.otherInterview.notes}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                otherInterview: { ...prev.otherInterview, notes: event.target.value }
              }))
            }
          />
        </label>
      </div>
    );
  }

  if (state.status === "offer") {
    return (
      <div className={blockClass}>
        <h4 className={titleClass}>Offer</h4>
        <label className={labelClass}>
          What was the offer?
          <textarea
            className={inputClass}
            rows={3}
            value={state.offerInfo.details}
            onChange={(event) =>
              setState((prev) => ({
                ...prev,
                offerInfo: { ...prev.offerInfo, details: event.target.value }
              }))
            }
          />
        </label>
      </div>
    );
  }

  return null;
}
