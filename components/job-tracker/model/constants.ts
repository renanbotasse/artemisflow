import { EMPTY_OFFER_INFO, EMPTY_OTHER_INTERVIEW, EMPTY_HR_INTERVIEW, EMPTY_TECH_INTERVIEW } from "@/lib/domain/jobs";
import type { TechInterviewMode } from "@/lib/domain/jobs";
import type { JobFormState } from "@/components/job-tracker/model/types";

export const EMPTY_FORM: JobFormState = {
  company: "",
  position: "",
  contact: "",
  location: "",
  url: "",
  applicationDate: "",
  salaryRange: "",
  status: "application",
  notes: "",
  hrInterview: { ...EMPTY_HR_INTERVIEW },
  techInterview: { ...EMPTY_TECH_INTERVIEW },
  otherInterview: { ...EMPTY_OTHER_INTERVIEW },
  offerInfo: { ...EMPTY_OFFER_INFO }
};

export const TECH_MODE_LABELS: Record<TechInterviewMode, string> = {
  "": "Not defined",
  conversation: "Conversation",
  live_code: "Live Coding",
  challenge_test: "Challenge Test"
};

