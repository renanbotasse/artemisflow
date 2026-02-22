import { isLockedStatus } from "@/lib/domain/jobs";
import type { Job } from "@/lib/domain/jobs";
import { relativeTime } from "@/components/job-tracker/model";
import { cardThemeClass } from "@/components/job-tracker/ui/theme";

type JobCardProps = {
  job: Job;
  cardNumber: number;
  onOpenDetails: (jobId: string) => void;
  onStartEdit: (job: Job) => void;
  onDelete: (jobId: string) => Promise<void>;
  lockMessage: (status: Job["status"]) => string;
};

export function JobCard({ job, cardNumber, onOpenDetails, onStartEdit, onDelete, lockMessage }: JobCardProps): JSX.Element {
  const locked = isLockedStatus(job.status);
  const updatedAgo = relativeTime(job.updatedAt || job.createdAt).toUpperCase();
  const themeClass = cardThemeClass(job.status);
  const actionClass =
    "grid h-11 w-11 place-items-center rounded-xl bg-[rgba(133,156,192,0.2)] text-[1.3rem] font-bold leading-none text-[#c4d5ef] transition duration-150 hover:-translate-y-px hover:bg-[rgba(133,156,192,0.33)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-[rgba(133,156,192,0.2)]";

  return (
    <article
      className={`grid min-h-[176px] cursor-pointer grid-rows-[auto_auto_auto_1fr] gap-[0.35rem] rounded-2xl border border-l-4 p-3 transition duration-150 hover:-translate-y-px ${themeClass} ${
        locked ? "shadow-[inset_0_0_0_1px_rgba(80,80,80,0.24)]" : ""
      }`}
      onClick={() => onOpenDetails(job.id)}
    >
      <header className="flex items-start justify-between gap-1.5">
        <div className="flex items-center gap-2">
          <span className="grid h-6 min-w-6 place-items-center rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(117,139,176,0.25)] px-1 text-[0.74rem] font-bold text-[#dce8fd]">
            {cardNumber}
          </span>
        </div>
        <p className="m-0 text-[0.8rem] font-bold text-[#7f95b7]">{updatedAgo}</p>
      </header>

      <h3 className="m-0 mt-1.5 text-[1.18rem] leading-[1.22] tracking-[-0.01em] text-[#f2f7ff]">{job.position || "-"}</h3>
      <p className="m-0 mt-1.5 text-[0.88rem] text-[#9eb2cf]">
        {[job.location, job.contact && `Contact ${job.contact}`].filter(Boolean).join(" • ")}
      </p>
      {job.notes ? (
        <p className="mt-0.5 truncate text-[0.79rem] leading-[1.3] text-[#8ba0c1]">{job.notes}</p>
      ) : null}

      <footer className="mt-auto flex items-center justify-between border-t border-[rgba(133,156,192,0.18)] pt-2.5">
        <span className="text-base font-bold tracking-[0.01em] text-[#d4e0f4]">{job.company || "-"}</span>
        <div className="flex items-center justify-end gap-1.5">
          <button
            className={actionClass}
            type="button"
            disabled={!job.url}
            title="Open link"
            onClick={(event) => {
              event.stopPropagation();
              if (job.url) window.open(job.url, "_blank", "noopener,noreferrer");
            }}
          >
            ↗
          </button>
          <button
            className={actionClass}
            type="button"
            title={locked ? lockMessage(job.status) : "Edit"}
            disabled={locked}
            onClick={(event) => {
              event.stopPropagation();
              onStartEdit(job);
            }}
          >
            ✎
          </button>
          <button
            className={`${actionClass} text-[#ff5f7a]`}
            type="button"
            title={locked ? lockMessage(job.status) : "Delete"}
            disabled={locked}
            onClick={(event) => {
              event.stopPropagation();
              void onDelete(job.id);
            }}
          >
            ✕
          </button>
        </div>
      </footer>
    </article>
  );
}
