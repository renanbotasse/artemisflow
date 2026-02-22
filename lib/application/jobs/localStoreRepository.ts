import {
  normalizeOfferInfo,
  normalizeOtherInterview,
  normalizeHrInterview,
  normalizeStatus,
  normalizeTechInterview
} from "@/lib/domain/jobs";
import type { Job, JobEvent, JobsStore } from "@/lib/domain/jobs";

export const LOCAL_STORE_KEY = "artemisflow.jobs.v1";
export const LOCAL_WELCOME_KEY = "artemisflow.welcome.v1";

export function generateJobId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function createEmptyStore(): JobsStore {
  return {
    jobs: [],
    deletedJobs: [],
    updatedAt: new Date().toISOString()
  };
}

export function normalizeJobRecord(job: Job): Job {
  return {
    ...job,
    sequence: Number.isInteger(job.sequence) && job.sequence > 0 ? job.sequence : 0,
    status: normalizeStatus(job.status),
    contact: typeof job.contact === "string" ? job.contact : "",
    applicationDate: typeof job.applicationDate === "string" ? job.applicationDate : "",
    salaryRange: typeof job.salaryRange === "string" ? job.salaryRange : "",
    hrInterview: normalizeHrInterview(job.hrInterview),
    techInterview: normalizeTechInterview(job.techInterview),
    otherInterview: normalizeOtherInterview(job.otherInterview),
    offerInfo: normalizeOfferInfo(job.offerInfo)
  };
}

function normalizeEventRecord(value: unknown): JobEvent | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Partial<JobEvent>;
  const type = input.type === "created" || input.type === "updated" || input.type === "deleted" ? input.type : "updated";
  const timestamp = typeof input.timestamp === "string" && input.timestamp ? input.timestamp : new Date().toISOString();
  const id = typeof input.id === "string" && input.id ? input.id : generateJobId();
  const rawChanges =
    input.changes && typeof input.changes === "object"
      ? (input.changes as Record<string, { from?: unknown; to?: unknown }>)
      : {};
  const changes: Record<string, { from: string; to: string }> = {};

  for (const [key, item] of Object.entries(rawChanges)) {
    if (!item || typeof item !== "object") continue;
    changes[key] = {
      from: String(item.from ?? ""),
      to: String(item.to ?? "")
    };
  }

  return { id, type, timestamp, changes };
}

function normalizeUnknownJobRecord(value: unknown): Job | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Partial<Job> & { rhInterview?: unknown };
  const now = new Date().toISOString();
  const events = Array.isArray(input.events)
    ? input.events.map((event) => normalizeEventRecord(event)).filter((event): event is JobEvent => Boolean(event))
    : [];

  return normalizeJobRecord({
    id: typeof input.id === "string" && input.id ? input.id : generateJobId(),
    sequence: Number.isFinite(Number(input.sequence)) ? Math.trunc(Number(input.sequence)) : 0,
    company: typeof input.company === "string" ? input.company : "",
    position: typeof input.position === "string" ? input.position : "",
    contact: typeof input.contact === "string" ? input.contact : "",
    location: typeof input.location === "string" ? input.location : "",
    applicationDate: typeof input.applicationDate === "string" ? input.applicationDate : "",
    salaryRange: typeof input.salaryRange === "string" ? input.salaryRange : "",
    url: typeof input.url === "string" ? input.url : "",
    notes: typeof input.notes === "string" ? input.notes : "",
    status: normalizeStatus(input.status),
    hrInterview: normalizeHrInterview(input.hrInterview ?? input.rhInterview),
    techInterview: normalizeTechInterview(input.techInterview),
    otherInterview: normalizeOtherInterview(input.otherInterview),
    offerInfo: normalizeOfferInfo(input.offerInfo),
    createdAt: typeof input.createdAt === "string" && input.createdAt ? input.createdAt : now,
    updatedAt: typeof input.updatedAt === "string" && input.updatedAt ? input.updatedAt : now,
    events,
    deletedAt: typeof input.deletedAt === "string" ? input.deletedAt : undefined
  });
}

function assignMissingSequences(jobs: Job[], deletedJobs: Job[]): { jobs: Job[]; deletedJobs: Job[] } {
  const used = new Set<number>();

  const markExisting = (item: Job): Job => {
    if (item.sequence > 0 && !used.has(item.sequence)) {
      used.add(item.sequence);
      return item;
    }
    return { ...item, sequence: 0 };
  };

  let nextValue = 1;
  const assignOne = (item: Job): Job => {
    if (item.sequence > 0) return item;
    while (used.has(nextValue)) nextValue += 1;
    const sequence = nextValue;
    used.add(sequence);
    nextValue += 1;
    return { ...item, sequence };
  };

  return {
    jobs: jobs.map(markExisting).map(assignOne),
    deletedJobs: deletedJobs.map(markExisting).map(assignOne)
  };
}

export function normalizeStore(value: unknown): JobsStore {
  if (!value || typeof value !== "object") {
    return createEmptyStore();
  }

  const input = value as Partial<JobsStore>;
  const jobs = Array.isArray(input.jobs)
    ? input.jobs.map((item) => normalizeUnknownJobRecord(item)).filter((job): job is Job => Boolean(job))
    : [];
  const deletedJobs = Array.isArray(input.deletedJobs)
    ? input.deletedJobs.map((item) => normalizeUnknownJobRecord(item)).filter((job): job is Job => Boolean(job))
    : [];
  const sequenced = assignMissingSequences(jobs, deletedJobs);

  return {
    jobs: sequenced.jobs,
    deletedJobs: sequenced.deletedJobs,
    updatedAt: typeof input.updatedAt === "string" && input.updatedAt ? input.updatedAt : new Date().toISOString()
  };
}

export function readJobsStore(): JobsStore {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORE_KEY);
    if (!raw) return createEmptyStore();
    const parsed = JSON.parse(raw) as unknown;
    return normalizeStore(parsed);
  } catch {
    return createEmptyStore();
  }
}

export function writeJobsStore(store: JobsStore): void {
  window.localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(store));
}
