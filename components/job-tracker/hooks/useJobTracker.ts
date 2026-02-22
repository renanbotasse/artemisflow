"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import {
  LOCAL_WELCOME_KEY,
  buildJobChanges,
  createEmptyStore,
  createJobWithSequence,
  generateJobId,
  jobsToCsv,
  normalizeJobRecord,
  readJobsStore,
  writeJobsStore
} from "@/lib/application/jobs";
import { isLockedStatus, normalizeStatus, phaseLabel } from "@/lib/domain/jobs";
import type { Job, JobStatus } from "@/lib/domain/jobs";
import { EMPTY_FORM, type JobFormState, type ToastState, type ToastType, jobToFormState, normalizeFormPayload } from "@/components/job-tracker/model";

function disabledLockMessage(status: JobStatus): string {
  if (status === "deny") {
    return "This job is locked in Deny. Move it to another phase to edit.";
  }
  return "This job is locked in Ghost. Move it to another phase to edit.";
}

type PersistResult = { ok: true } | { ok: false };

export function useJobTracker() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [deletedJobs, setDeletedJobs] = useState<Job[]>([]);
  const [activePhase, setActivePhaseState] = useState<JobStatus>("application");
  const [selectedJobId, setSelectedJobId] = useState("");
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDetailsEditing, setIsDetailsEditing] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(false);
  const [detailsFormState, setDetailsFormState] = useState<JobFormState>(EMPTY_FORM);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formState, setFormState] = useState<JobFormState>(EMPTY_FORM);
  const [toast, setToast] = useState<ToastState>(null);

  function showToast(message: string, type: ToastType = "info"): void {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 2600);
  }

  function setActivePhase(phase: JobStatus): void {
    const normalized = normalizeStatus(phase);
    setActivePhaseState(normalized);

    const url = new URL(window.location.href);
    url.searchParams.set("phase", normalized);
    window.history.replaceState({}, "", url.toString());
  }

  function persistStore(nextJobs: Job[], nextDeletedJobs: Job[]): PersistResult {
    try {
      writeJobsStore({
        jobs: nextJobs,
        deletedJobs: nextDeletedJobs,
        updatedAt: new Date().toISOString()
      });
      setJobs(nextJobs);
      setDeletedJobs(nextDeletedJobs);

      if (selectedJobId && !nextJobs.some((job) => job.id === selectedJobId)) {
        setSelectedJobId("");
        setIsDetailsOpen(false);
      }

      return { ok: true };
    } catch {
      showToast("Failed to save browser storage.", "error");
      return { ok: false };
    }
  }

  function dismissWelcome(): void {
    try {
      window.localStorage.setItem(LOCAL_WELCOME_KEY, "1");
    } catch {
      // intentionally empty: app still works if localStorage is unavailable
    }
    setIsWelcomeOpen(false);
  }

  useEffect(() => {
    const phaseFromUrl = normalizeStatus(new URLSearchParams(window.location.search).get("phase") || "application");
    setActivePhaseState(phaseFromUrl);

    try {
      const store = readJobsStore();
      setJobs(store.jobs);
      setDeletedJobs(store.deletedJobs);
      writeJobsStore(store);

      if (!window.localStorage.getItem(LOCAL_WELCOME_KEY)) {
        setIsWelcomeOpen(true);
      }
    } catch {
      const empty = createEmptyStore();
      setJobs(empty.jobs);
      setDeletedJobs(empty.deletedJobs);
      showToast("Failed to load browser storage.", "error");
    }
  }, []);

  const selectedJob = useMemo(
    () => jobs.find((job) => job.id === selectedJobId) || null,
    [jobs, selectedJobId]
  );

  const activePhaseJobs = useMemo(() => {
    return jobs
      .filter((job) => normalizeStatus(job.status) === activePhase)
      .sort((a, b) => {
        const dateA = new Date(a.updatedAt || a.createdAt || 0).getTime();
        const dateB = new Date(b.updatedAt || b.createdAt || 0).getTime();
        return dateB - dateA;
      });
  }, [activePhase, jobs]);

  const selectedIsLocked = selectedJob ? isLockedStatus(selectedJob.status) : false;

  function countByPhase(phase: JobStatus): number {
    return jobs.filter((job) => normalizeStatus(job.status) === phase).length;
  }

  function openDetails(jobId: string): void {
    const job = jobs.find((item) => item.id === jobId);
    setSelectedJobId(jobId);
    if (job) {
      setDetailsFormState(jobToFormState(job));
    }
    setIsDetailsEditing(false);
    setIsDetailsOpen(true);
  }

  function closeDetails(): void {
    setIsDetailsOpen(false);
    setIsDetailsEditing(false);
    setSelectedJobId("");
  }

  function hideDetailsPanel(): void {
    setIsDetailsOpen(false);
  }

  function startDetailsEdit(job: Job): void {
    if (isLockedStatus(job.status)) {
      showToast(disabledLockMessage(job.status), "error");
      return;
    }

    setSelectedJobId(job.id);
    setDetailsFormState(jobToFormState(job));
    setIsDetailsOpen(true);
    setIsDetailsEditing(true);
  }

  function cancelDetailsEdit(): void {
    if (selectedJob) {
      setDetailsFormState(jobToFormState(selectedJob));
    }
    setIsDetailsEditing(false);
  }

  function openForm(): void {
    setFormState({ ...EMPTY_FORM, status: activePhase });
    setIsFormOpen(true);
  }

  function closeForm(): void {
    setIsFormOpen(false);
    setFormState({ ...EMPTY_FORM, status: activePhase });
  }

  async function handleDelete(jobId: string): Promise<void> {
    const job = jobs.find((item) => item.id === jobId);
    if (!job) return;

    if (isLockedStatus(job.status)) {
      showToast(disabledLockMessage(job.status), "error");
      return;
    }

    const confirmed = window.confirm(`Delete "${job.position}" at "${job.company}"?`);
    if (!confirmed) return;

    const now = new Date().toISOString();
    const removed: Job = {
      ...job,
      deletedAt: now,
      updatedAt: now,
      events: [...job.events, { id: generateJobId(), type: "deleted", timestamp: now, changes: {} }]
    };

    const nextJobs = jobs.filter((item) => item.id !== jobId);
    const nextDeletedJobs = [removed, ...deletedJobs];
    const saved = persistStore(nextJobs, nextDeletedJobs);
    if (!saved.ok) return;

    if (selectedJobId === jobId) closeDetails();
    showToast("Job deleted.", "success");
  }

  async function moveJobToPhase(jobId: string, nextPhase: JobStatus): Promise<void> {
    const current = jobs.find((item) => item.id === jobId);
    if (!current) return;

    const now = new Date().toISOString();
    const updatedBase = normalizeJobRecord({
      ...current,
      status: nextPhase,
      updatedAt: now
    });
    const changes = buildJobChanges(current, updatedBase);
    if (Object.keys(changes).length === 0) return;

    const updated: Job = {
      ...updatedBase,
      events: [...current.events, { id: generateJobId(), type: "updated", timestamp: now, changes }]
    };

    const nextJobs = jobs.map((job) => (job.id === updated.id ? updated : job));
    const saved = persistStore(nextJobs, deletedJobs);
    if (!saved.ok) return;

    setActivePhase(nextPhase);
    showToast(`Job moved to ${phaseLabel(nextPhase)}.`, "success");
  }

  async function onSubmitForm(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const payload = normalizeFormPayload(formState);
    if (!payload.company || !payload.position) {
      showToast("Company and role are required.", "error");
      return;
    }

    const now = new Date().toISOString();
    const store = { jobs, deletedJobs, updatedAt: now };
    const created = createJobWithSequence(
      store,
      {
        company: payload.company,
        position: payload.position,
        contact: payload.contact,
        location: payload.location,
        applicationDate: payload.applicationDate,
        salaryRange: payload.salaryRange,
        url: payload.url,
        notes: payload.notes,
        status: payload.status,
        hrInterview: payload.hrInterview,
        techInterview: payload.techInterview,
        otherInterview: payload.otherInterview,
        offerInfo: payload.offerInfo,
        createdAt: now,
        updatedAt: now,
        events: [{ id: generateJobId(), type: "created", timestamp: now, changes: {} }],
        deletedAt: undefined
      },
      generateJobId()
    );

    const saved = persistStore([created, ...jobs], deletedJobs);
    if (!saved.ok) return;

    setActivePhase(payload.status);
    closeForm();
    showToast("Job created.", "success");
  }

  async function saveDetailsEdit(): Promise<void> {
    if (!selectedJob) return;
    if (isLockedStatus(selectedJob.status)) {
      showToast(disabledLockMessage(selectedJob.status), "error");
      return;
    }

    const payload = normalizeFormPayload(detailsFormState);
    if (!payload.company || !payload.position) {
      showToast("Company and role are required.", "error");
      return;
    }

    const now = new Date().toISOString();
    const updatedBase = normalizeJobRecord({
      ...selectedJob,
      ...payload,
      updatedAt: now
    });
    const changes = buildJobChanges(selectedJob, updatedBase);
    if (Object.keys(changes).length === 0) {
      setIsDetailsEditing(false);
      showToast("No changes to save.", "info");
      return;
    }

    const updated: Job = {
      ...updatedBase,
      events: [...selectedJob.events, { id: generateJobId(), type: "updated", timestamp: now, changes }]
    };
    const nextJobs = jobs.map((job) => (job.id === updated.id ? updated : job));
    const saved = persistStore(nextJobs, deletedJobs);
    if (!saved.ok) return;

    setDetailsFormState(jobToFormState(updated));
    setIsDetailsEditing(false);
    setActivePhase(updated.status);
    showToast("Job updated.", "success");
  }

  function exportCsvFromBrowser(): void {
    if (jobs.length === 0) {
      showToast("There are no jobs to export.", "info");
      return;
    }

    try {
      const csv = jobsToCsv(jobs);
      const dateLabel = new Date().toISOString().slice(0, 10);
      const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `jobs-${dateLabel}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      showToast("CSV exported.", "success");
    } catch {
      showToast("Failed to export CSV.", "error");
    }
  }

  return {
    jobs,
    activePhase,
    selectedJobId,
    isDetailsOpen,
    isDetailsEditing,
    isWelcomeOpen,
    detailsFormState,
    isFormOpen,
    formState,
    toast,
    selectedJob,
    activePhaseJobs,
    selectedIsLocked,
    setActivePhase,
    countByPhase,
    openDetails,
    closeDetails,
    hideDetailsPanel,
    startDetailsEdit,
    cancelDetailsEdit,
    openForm,
    closeForm,
    handleDelete,
    moveJobToPhase,
    onSubmitForm,
    saveDetailsEdit,
    exportCsvFromBrowser,
    dismissWelcome,
    setFormState,
    setDetailsFormState,
    disabledLockMessage
  };
}
