import {
  EMPTY_OFFER_INFO,
  EMPTY_OTHER_INTERVIEW,
  EMPTY_HR_INTERVIEW,
  EMPTY_TECH_INTERVIEW,
  LOCKED_STATUSES,
  PHASES,
  STATUS_ALIASES,
  TECH_MODE_ALIASES
} from "@/lib/domain/jobs/constants";
import type {
  JobStatus,
  OfferInfo,
  OtherInterviewInfo,
  HRInterviewInfo,
  TechInterviewInfo,
  TechInterviewMode
} from "@/lib/domain/jobs/types";

const PHASE_SET = new Set<JobStatus>(PHASES.map((phase) => phase.id));

function normalizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim();
}

function normalizeUrl(value: unknown): string {
  const url = normalizeText(value);
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}

export function normalizeStatusToken(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ -]+/g, "_");
}

export function normalizeStatus(value: unknown): JobStatus {
  const token = normalizeStatusToken(value);
  if (!token) return "application";

  if (PHASE_SET.has(token as JobStatus)) {
    return token as JobStatus;
  }

  return STATUS_ALIASES[token] ?? "application";
}

export function phaseLabel(status: JobStatus): string {
  const found = PHASES.find((phase) => phase.id === status);
  return found ? found.label : status;
}

export function isLockedStatus(status: JobStatus): boolean {
  return LOCKED_STATUSES.has(status);
}

export function normalizeTechMode(value: unknown): TechInterviewMode {
  const token = normalizeStatusToken(value);
  return TECH_MODE_ALIASES[token as keyof typeof TECH_MODE_ALIASES] ?? "";
}

export function normalizeHrInterview(value: unknown): HRInterviewInfo {
  if (!value || typeof value !== "object") {
    return { ...EMPTY_HR_INTERVIEW };
  }

  const input = value as Partial<HRInterviewInfo>;
  return {
    dateTime: normalizeText(input.dateTime),
    link: normalizeUrl(input.link),
    participant: normalizeText(input.participant)
  };
}

export function normalizeTechInterview(value: unknown): TechInterviewInfo {
  if (!value || typeof value !== "object") {
    return { ...EMPTY_TECH_INTERVIEW };
  }

  const input = value as Partial<TechInterviewInfo>;
  return {
    dateTime: normalizeText(input.dateTime),
    link: normalizeUrl(input.link),
    participants: normalizeText(input.participants),
    mode: normalizeTechMode(input.mode)
  };
}

export function normalizeOtherInterview(value: unknown): OtherInterviewInfo {
  if (!value || typeof value !== "object") {
    return { ...EMPTY_OTHER_INTERVIEW };
  }

  const input = value as Partial<OtherInterviewInfo>;
  return {
    dateTime: normalizeText(input.dateTime),
    link: normalizeUrl(input.link),
    notes: normalizeText(input.notes)
  };
}

export function normalizeOfferInfo(value: unknown): OfferInfo {
  if (!value || typeof value !== "object") {
    return { ...EMPTY_OFFER_INFO };
  }

  const input = value as Partial<OfferInfo>;
  return {
    details: normalizeText(input.details)
  };
}

