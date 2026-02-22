import type { Job, JobsStore } from "@/lib/domain/jobs";
import { normalizeJobRecord } from "@/lib/application/jobs/localStoreRepository";

function nextSequence(store: JobsStore): number {
  const all = [...store.jobs, ...store.deletedJobs];
  const max = all.reduce((acc, item) => (item.sequence > acc ? item.sequence : acc), 0);
  return max + 1;
}

export function buildJobChanges(before: Job, after: Job): Record<string, { from: string; to: string }> {
  const fields = ["company", "position", "contact", "location", "applicationDate", "salaryRange", "url", "notes", "status"] as const;
  const changes: Record<string, { from: string; to: string }> = {};

  for (const field of fields) {
    if ((before[field] || "") !== (after[field] || "")) {
      changes[field] = { from: before[field] || "", to: after[field] || "" };
    }
  }

  const nestedFields: Array<{
    key: string;
    before: Record<string, string>;
    after: Record<string, string>;
  }> = [
    { key: "hrInterview", before: before.hrInterview, after: after.hrInterview },
    {
      key: "techInterview",
      before: {
        dateTime: before.techInterview.dateTime,
        link: before.techInterview.link,
        participants: before.techInterview.participants,
        mode: before.techInterview.mode
      },
      after: {
        dateTime: after.techInterview.dateTime,
        link: after.techInterview.link,
        participants: after.techInterview.participants,
        mode: after.techInterview.mode
      }
    },
    { key: "otherInterview", before: before.otherInterview, after: after.otherInterview },
    { key: "offerInfo", before: before.offerInfo, after: after.offerInfo }
  ];

  for (const item of nestedFields) {
    const beforeRaw = JSON.stringify(item.before);
    const afterRaw = JSON.stringify(item.after);
    if (beforeRaw !== afterRaw) {
      changes[item.key] = { from: beforeRaw, to: afterRaw };
    }
  }

  return changes;
}

export function createJobWithSequence(store: JobsStore, payload: Omit<Job, "id" | "sequence">, id: string): Job {
  return normalizeJobRecord({
    ...payload,
    id,
    sequence: nextSequence(store)
  });
}

