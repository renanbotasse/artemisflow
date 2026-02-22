import type { JobStatus, OfferInfo, OtherInterviewInfo, HRInterviewInfo, TechInterviewInfo } from "@/lib/domain/jobs/types";

export const PHASES = [
  { id: "application", label: "Applications" },
  { id: "hr_interview", label: "HR Interview" },
  { id: "tech_interview", label: "Tech Interview" },
  { id: "other_interview", label: "Other Interview" },
  { id: "offer", label: "Offer" },
  { id: "deny", label: "Deny" },
  { id: "ghost", label: "Ghost" }
] as const;

export const STATUS_ALIASES: Record<string, JobStatus> = {
  rh_interview: "hr_interview",
  saved: "application",
  applied: "application",
  apliquei: "application",
  contato_inicial: "application",
  contato: "application",
  reuniao: "application",
  reuniao_inicial: "application",
  pre_entrevista: "hr_interview",
  interview: "hr_interview",
  entrevistado: "hr_interview",
  entrevista_agendada: "hr_interview",
  entrevista_ia: "hr_interview",
  entrevista_por_ia: "hr_interview",
  entrevista_tecnica: "tech_interview",
  prova_tecnica: "tech_interview",
  avaliacao_tecnica: "tech_interview",
  teste_enviado: "tech_interview",
  rejected: "deny",
  denied: "deny",
  recusado: "deny",
  recusada: "deny",
  archived: "ghost",
  sem_resposta: "ghost",
  ghosted: "ghost",
  others_interview: "other_interview"
};

export const TECH_MODE_ALIASES = {
  conversation: "conversation",
  conversa: "conversation",
  live_code: "live_code",
  livecode: "live_code",
  challanged_test: "challenge_test",
  challenged_test: "challenge_test",
  challenge_test: "challenge_test",
  teste_desafio: "challenge_test"
} as const;

export const EMPTY_HR_INTERVIEW: HRInterviewInfo = {
  dateTime: "",
  link: "",
  participant: ""
};

export const EMPTY_TECH_INTERVIEW: TechInterviewInfo = {
  dateTime: "",
  link: "",
  participants: "",
  mode: ""
};

export const EMPTY_OTHER_INTERVIEW: OtherInterviewInfo = {
  dateTime: "",
  link: "",
  notes: ""
};

export const EMPTY_OFFER_INFO: OfferInfo = {
  details: ""
};

export const LOCKED_STATUSES = new Set<JobStatus>(["deny", "ghost"]);
