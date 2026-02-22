import type { JobStatus } from "@/lib/domain/jobs";

type PhaseIconProps = {
  status: JobStatus;
  className?: string;
};

export function PhaseIcon({ status, className = "" }: PhaseIconProps): JSX.Element {
  const iconClass = `h-4 w-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] ${className}`.trim();

  if (status === "application") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M9 19V15H15V19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (status === "hr_interview") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 6.8A2.8 2.8 0 0 1 6.8 4H17.2A2.8 2.8 0 0 1 20 6.8V13.2A2.8 2.8 0 0 1 17.2 16H10L6 20V16H6.8A2.8 2.8 0 0 1 4 13.2V6.8Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (status === "tech_interview") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 8L5 12L9 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M15 8L19 12L15 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (status === "other_interview") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M6 19C6.5 15.6 9 14 12 14C15 14 17.5 15.6 18 19" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M3 18.5C3.3 16.3 4.5 15 6.2 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M21 18.5C20.7 16.3 19.5 15 17.8 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  if (status === "offer") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M8 5H16V9A4 4 0 0 1 12 13A4 4 0 0 1 8 9V5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M12 13V18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M9 20H15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 7H6.8A2.3 2.3 0 0 0 4.5 9.3V9.8A2.2 2.2 0 0 0 6.7 12H8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M16 7H17.2A2.3 2.3 0 0 1 19.5 9.3V9.8A2.2 2.2 0 0 1 17.3 12H16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (status === "deny") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M7 17L17 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2.4 12C4.2 8.4 7.8 6 12 6C16.2 6 19.8 8.4 21.6 12C19.8 15.6 16.2 18 12 18C7.8 18 4.2 15.6 2.4 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 20L20 4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
