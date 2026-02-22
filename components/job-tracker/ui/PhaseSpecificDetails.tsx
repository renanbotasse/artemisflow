import type { Job } from "@/lib/domain/jobs";
import { TECH_MODE_LABELS } from "@/components/job-tracker/model";

type PhaseSpecificDetailsProps = {
  job: Job;
};

export function PhaseSpecificDetails({ job }: PhaseSpecificDetailsProps): JSX.Element | null {
  if (job.status === "hr_interview") {
    return (
      <div className="border-t border-[#e7edf6] pt-4">
        <h4 className="mb-2 m-0 text-[0.95rem] text-[#17223a]">HR Interview</h4>
        <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Date and Time</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.hrInterview.dateTime || "-"}</p>
          </div>
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Interview Link</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.hrInterview.link || "-"}</p>
          </div>
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Participant</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.hrInterview.participant || "-"}</p>
          </div>
        </div>
      </div>
    );
  }

  if (job.status === "tech_interview") {
    return (
      <div className="border-t border-[#e7edf6] pt-4">
        <h4 className="mb-2 m-0 text-[0.95rem] text-[#17223a]">Tech Interview</h4>
        <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Date and Time</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.techInterview.dateTime || "-"}</p>
          </div>
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Interview Link</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.techInterview.link || "-"}</p>
          </div>
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Participants</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.techInterview.participants || "-"}</p>
          </div>
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Tech Interview Type</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{TECH_MODE_LABELS[job.techInterview.mode] || "-"}</p>
          </div>
        </div>
      </div>
    );
  }

  if (job.status === "other_interview") {
    return (
      <div className="border-t border-[#e7edf6] pt-4">
        <h4 className="mb-2 m-0 text-[0.95rem] text-[#17223a]">Other Interview</h4>
        <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Date and Time</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.otherInterview.dateTime || "-"}</p>
          </div>
          <div>
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Link</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.otherInterview.link || "-"}</p>
          </div>
          <div className="col-span-full">
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Notes</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.otherInterview.notes || "-"}</p>
          </div>
        </div>
      </div>
    );
  }

  if (job.status === "offer") {
    return (
      <div className="border-t border-[#e7edf6] pt-4">
        <h4 className="mb-2 m-0 text-[0.95rem] text-[#17223a]">Offer</h4>
        <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
          <div className="col-span-full">
            <strong className="mb-1 block text-[0.76rem] text-[#90a1ba]">Offer Details</strong>
            <p className="m-0 text-[0.9rem] leading-[1.4] text-[#1b2a46]">{job.offerInfo.details || "-"}</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
