import type { Job, JobStatus } from "@/lib/domain/jobs";

export type ToastType = "info" | "success" | "error";

export type ToastState = {
  message: string;
  type: ToastType;
} | null;

export type JobFormState = {
  company: string;
  position: string;
  contact: string;
  location: string;
  url: string;
  applicationDate: string;
  salaryRange: string;
  status: JobStatus;
  notes: string;
  hrInterview: Job["hrInterview"];
  techInterview: Job["techInterview"];
  otherInterview: Job["otherInterview"];
  offerInfo: Job["offerInfo"];
};

