import type { CSSProperties } from "react";

import type { JobStatus } from "@/lib/domain/jobs";

type PhaseTheme = {
  accent: string;
  accentStrong: string;
  accentSoft: string;
  panelBorder: string;
  mainA: string;
  mainB: string;
};

type ThemeVars = CSSProperties & Record<`--${string}`, string>;

const PHASE_THEME: Record<JobStatus, PhaseTheme> = {
  application: {
    accent: "#94a3b8",
    accentStrong: "#7f91ab",
    accentSoft: "rgba(148, 163, 184, 0.2)",
    panelBorder: "#1d2f53",
    mainA: "#061338",
    mainB: "#081b4a"
  },
  hr_interview: {
    accent: "#38bdf8",
    accentStrong: "#1ca3df",
    accentSoft: "rgba(56, 189, 248, 0.2)",
    panelBorder: "#1d2f53",
    mainA: "#061338",
    mainB: "#081b4a"
  },
  tech_interview: {
    accent: "#a855f7",
    accentStrong: "#8c3de0",
    accentSoft: "rgba(168, 85, 247, 0.2)",
    panelBorder: "#1d2f53",
    mainA: "#061338",
    mainB: "#081b4a"
  },
  other_interview: {
    accent: "#f59e0b",
    accentStrong: "#d88a08",
    accentSoft: "rgba(245, 158, 11, 0.2)",
    panelBorder: "#1d2f53",
    mainA: "#061338",
    mainB: "#081b4a"
  },
  offer: {
    accent: "#10b981",
    accentStrong: "#0e9e6f",
    accentSoft: "rgba(16, 185, 129, 0.2)",
    panelBorder: "#1d2f53",
    mainA: "#061338",
    mainB: "#081b4a"
  },
  deny: {
    accent: "#f43f5e",
    accentStrong: "#d93651",
    accentSoft: "rgba(244, 63, 94, 0.18)",
    panelBorder: "#1d2f53",
    mainA: "#061338",
    mainB: "#081b4a"
  },
  ghost: {
    accent: "#64748b",
    accentStrong: "#526176",
    accentSoft: "rgba(100, 116, 139, 0.22)",
    panelBorder: "#1d2f53",
    mainA: "#061338",
    mainB: "#081b4a"
  }
};

const CARD_THEME_CLASS: Record<JobStatus, string> = {
  application: "border-[rgba(148,163,184,0.35)] border-l-[#94a3b8] bg-[#1a2644] hover:bg-[#1f2d4d] hover:border-[#94a3b8]",
  hr_interview: "border-[rgba(56,189,248,0.52)] border-l-[#38bdf8] bg-[#1a2644] hover:bg-[#1f2d4d] hover:border-[#38bdf8]",
  tech_interview: "border-[rgba(168,85,247,0.55)] border-l-[#a855f7] bg-[#1a2644] hover:bg-[#1f2d4d] hover:border-[#a855f7]",
  other_interview: "border-[rgba(245,158,11,0.58)] border-l-[#f59e0b] bg-[#1a2644] hover:bg-[#1f2d4d] hover:border-[#f59e0b]",
  offer: "border-[rgba(16,185,129,0.56)] border-l-[#10b981] bg-[#1a2644] hover:bg-[#1f2d4d] hover:border-[#10b981]",
  deny: "border-[rgba(244,63,94,0.48)] border-l-[#f43f5e] bg-[#2e1d34] hover:bg-[#392243] hover:border-[#f43f5e]",
  ghost: "border-[rgba(100,116,139,0.5)] border-l-[#64748b] bg-[#1f283c] hover:bg-[#273149] hover:border-[#64748b]"
};

export function buildShellStyle(status: JobStatus): ThemeVars {
  const theme = PHASE_THEME[status];

  return {
    "--phase-accent": theme.accent,
    "--phase-accent-strong": theme.accentStrong,
    "--phase-accent-soft": theme.accentSoft,
    "--phase-panel-border": theme.panelBorder,
    "--phase-main-a": theme.mainA,
    "--phase-main-b": theme.mainB
  };
}

export function cardThemeClass(status: JobStatus): string {
  return CARD_THEME_CLASS[status];
}
