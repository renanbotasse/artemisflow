import { phaseLabel } from "@/lib/domain/jobs";
import type { Job, JobStatus } from "@/lib/domain/jobs";
import { JobCard } from "@/components/job-tracker/ui/JobCard";

type JobsBoardProps = {
  activePhase: JobStatus;
  jobs: Job[];
  onOpenDetails: (jobId: string) => void;
  onStartEdit: (job: Job) => void;
  onDelete: (jobId: string) => Promise<void>;
  lockMessage: (status: JobStatus) => string;
};

export function JobsBoard({ activePhase, jobs, onOpenDetails, onStartEdit, onDelete, lockMessage }: JobsBoardProps): JSX.Element {
  return (
    <main className="bg-[radial-gradient(circle_at_84%_10%,rgba(56,189,248,0.14)_0%,transparent_36%),radial-gradient(circle_at_10%_94%,rgba(168,85,247,0.12)_0%,transparent_33%),linear-gradient(160deg,var(--phase-main-a),var(--phase-main-b))] px-5 py-5">
      <header>
        <div>
          <h1 className="m-0 mt-1 text-[clamp(1.25rem,2vw,1.65rem)] tracking-[-0.01em] text-[#f1f6ff]">
          Your next offer, under control.
          </h1>
          <p className="mt-2 max-w-[780px] text-[0.96rem] text-[#9cb2d1]">
          Track every stage.
          </p>
        </div>
      </header>

      <section className="mt-3 rounded-2xl border border-[var(--phase-panel-border)] bg-[rgba(7,21,50,0.7)] shadow-[inset_0_0_0_1px_rgba(93,114,152,0.14)] min-h-[calc(100vh-170px)]">
        <header className="flex items-baseline justify-between gap-3 border-b border-[rgba(130,151,189,0.2)] px-4 py-[0.84rem]">
          <h2 className="m-0 text-[1.02rem] text-[#f3f8ff]">{phaseLabel(activePhase)}</h2>
          <p className="m-0 text-[0.84rem] text-[#8fa2bf]">
            {jobs.length} {jobs.length === 1 ? "job" : "jobs"} in this phase
          </p>
        </header>

        <div className="grid auto-rows-min grid-cols-[repeat(auto-fill,minmax(270px,1fr))] content-start gap-3 p-3.5">
          {jobs.length === 0 ? (
            <div className="col-span-full grid min-h-[130px] place-items-center rounded-[14px] border border-dashed border-[#38507c] p-4 text-center text-[#8ea4c2]">
              <p>No jobs in this phase.</p>
            </div>
          ) : (
            jobs.map((job, index) => (
              <JobCard
                key={job.id}
                job={job}
                cardNumber={index + 1}
                onOpenDetails={onOpenDetails}
                onStartEdit={onStartEdit}
                onDelete={onDelete}
                lockMessage={lockMessage}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}
