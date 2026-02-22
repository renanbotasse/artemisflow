import { normalizeOfferInfo, normalizeOtherInterview, normalizeHrInterview, normalizeStatus, normalizeTechInterview } from "@/lib/domain/jobs";
import type { Job } from "@/lib/domain/jobs";
import type { JobFormState } from "@/components/job-tracker/model/types";

export function jobToFormState(job: Job): JobFormState {
  return {
    company: job.company,
    position: job.position,
    contact: job.contact || "",
    location: job.location || "",
    url: job.url || "",
    applicationDate: job.applicationDate || "",
    salaryRange: job.salaryRange || "",
    status: normalizeStatus(job.status),
    notes: job.notes || "",
    hrInterview: normalizeHrInterview(job.hrInterview),
    techInterview: normalizeTechInterview(job.techInterview),
    otherInterview: normalizeOtherInterview(job.otherInterview),
    offerInfo: normalizeOfferInfo(job.offerInfo)
  };
}

export function normalizeFormPayload(state: JobFormState): JobFormState {
  return {
    ...state,
    company: state.company.trim(),
    position: state.position.trim(),
    contact: state.contact.trim(),
    location: state.location.trim(),
    applicationDate: state.applicationDate.trim(),
    salaryRange: state.salaryRange.trim(),
    status: normalizeStatus(state.status),
    notes: state.notes.trim(),
    hrInterview: normalizeHrInterview(state.hrInterview),
    techInterview: normalizeTechInterview(state.techInterview),
    otherInterview: normalizeOtherInterview(state.otherInterview),
    offerInfo: normalizeOfferInfo(state.offerInfo),
    url: (() => {
      const raw = state.url.trim();
      if (!raw) return "";
      if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
      return `https://${raw}`;
    })()
  };
}

