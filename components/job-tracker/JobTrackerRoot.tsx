"use client";

import type { JobStatus } from "@/lib/domain/jobs";
import { useJobTracker } from "@/components/job-tracker/hooks/useJobTracker";
import { DetailsDrawer } from "@/components/job-tracker/ui/DetailsDrawer";
import { JobFormModal } from "@/components/job-tracker/ui/JobFormModal";
import { JobsBoard } from "@/components/job-tracker/ui/JobsBoard";
import { JobsSidebar } from "@/components/job-tracker/ui/JobsSidebar";
import { SiteFooter } from "@/components/job-tracker/ui/SiteFooter";
import { Toast } from "@/components/job-tracker/ui/Toast";
import { WelcomeModal } from "@/components/job-tracker/ui/WelcomeModal";
import { buildShellStyle } from "@/components/job-tracker/ui/theme";

export default function JobTrackerRoot(): JSX.Element {
  const tracker = useJobTracker();

  function handleSelectPhase(phase: JobStatus): void {
    tracker.setActivePhase(phase);
    tracker.hideDetailsPanel();
  }

  return (
    <div style={buildShellStyle(tracker.activePhase)}>
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[296px_1fr]">
        <JobsSidebar
          activePhase={tracker.activePhase}
          countByPhase={tracker.countByPhase}
          onOpenForm={tracker.openForm}
          onExportCsv={tracker.exportCsvFromBrowser}
          onSelectPhase={handleSelectPhase}
        />

        <JobsBoard
          activePhase={tracker.activePhase}
          jobs={tracker.activePhaseJobs}
          onOpenDetails={tracker.openDetails}
          onStartEdit={tracker.startDetailsEdit}
          onDelete={tracker.handleDelete}
          lockMessage={tracker.disabledLockMessage}
        />
      </div>
      <SiteFooter />

      <DetailsDrawer
        isOpen={tracker.isDetailsOpen}
        job={tracker.selectedJob}
        isEditing={tracker.isDetailsEditing}
        isLocked={tracker.selectedIsLocked}
        detailsFormState={tracker.detailsFormState}
        setDetailsFormState={tracker.setDetailsFormState}
        onClose={tracker.closeDetails}
        onStartEdit={tracker.startDetailsEdit}
        onCancelEdit={tracker.cancelDetailsEdit}
        onSaveEdit={tracker.saveDetailsEdit}
        onDelete={tracker.handleDelete}
        onMovePhase={tracker.moveJobToPhase}
        lockMessage={tracker.disabledLockMessage}
      />

      <JobFormModal
        isOpen={tracker.isFormOpen}
        formState={tracker.formState}
        setFormState={tracker.setFormState}
        onClose={tracker.closeForm}
        onSubmit={tracker.onSubmitForm}
      />

      <WelcomeModal isOpen={tracker.isWelcomeOpen} onDismiss={tracker.dismissWelcome} />
      <Toast toast={tracker.toast} />
    </div>
  );
}
