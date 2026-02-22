export type JobStatus =
  | "application"
  | "hr_interview"
  | "tech_interview"
  | "other_interview"
  | "offer"
  | "deny"
  | "ghost";

export type TechInterviewMode = "conversation" | "live_code" | "challenge_test" | "";

export type HRInterviewInfo = {
  dateTime: string;
  link: string;
  participant: string;
};

export type TechInterviewInfo = {
  dateTime: string;
  link: string;
  participants: string;
  mode: TechInterviewMode;
};

export type OtherInterviewInfo = {
  dateTime: string;
  link: string;
  notes: string;
};

export type OfferInfo = {
  details: string;
};

export type JobEvent = {
  id: string;
  type: "created" | "updated" | "deleted";
  timestamp: string;
  changes: Record<string, { from: string; to: string }>;
};

export type Job = {
  id: string;
  sequence: number;
  company: string;
  position: string;
  contact: string;
  location: string;
  applicationDate: string;
  salaryRange: string;
  url: string;
  notes: string;
  status: JobStatus;
  hrInterview: HRInterviewInfo;
  techInterview: TechInterviewInfo;
  otherInterview: OtherInterviewInfo;
  offerInfo: OfferInfo;
  createdAt: string;
  updatedAt: string;
  events: JobEvent[];
  deletedAt?: string;
};

export type JobsStore = {
  jobs: Job[];
  deletedJobs: Job[];
  updatedAt: string;
};

