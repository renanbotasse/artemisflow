import type { Job } from "@/lib/domain/jobs";

function escapeCsvCell(value: unknown): string {
  const raw = String(value ?? "");
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (/[",\n]/.test(normalized)) {
    return `"${normalized.replace(/"/g, "\"\"")}"`;
  }
  return normalized;
}

function toCsvRow(cells: unknown[]): string {
  return cells.map((cell) => escapeCsvCell(cell)).join(",");
}

export function jobsToCsv(jobs: Job[]): string {
  const headers = [
    "sequence",
    "id",
    "company",
    "position",
    "status",
    "contact",
    "location",
    "applicationDate",
    "salaryRange",
    "url",
    "notes",
    "hrInterviewDateTime",
    "hrInterviewLink",
    "hrInterviewParticipant",
    "techInterviewDateTime",
    "techInterviewLink",
    "techInterviewParticipants",
    "techInterviewMode",
    "otherInterviewDateTime",
    "otherInterviewLink",
    "otherInterviewNotes",
    "offerDetails",
    "createdAt",
    "updatedAt"
  ];

  const rows = jobs.map((job) =>
    toCsvRow([
      job.sequence,
      job.id,
      job.company,
      job.position,
      job.status,
      job.contact,
      job.location,
      job.applicationDate,
      job.salaryRange,
      job.url,
      job.notes,
      job.hrInterview.dateTime,
      job.hrInterview.link,
      job.hrInterview.participant,
      job.techInterview.dateTime,
      job.techInterview.link,
      job.techInterview.participants,
      job.techInterview.mode,
      job.otherInterview.dateTime,
      job.otherInterview.link,
      job.otherInterview.notes,
      job.offerInfo.details,
      job.createdAt,
      job.updatedAt
    ])
  );

  return [toCsvRow(headers), ...rows].join("\n");
}
