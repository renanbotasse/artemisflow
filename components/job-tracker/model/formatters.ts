export function formatDate(iso: string): string {
  if (!iso) return "-";
  try {
    return new Date(iso).toLocaleString("en-US");
  } catch {
    return iso;
  }
}

export function relativeTime(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);
  const abs = Math.abs(diffSeconds);
  const units = [
    { label: "year", seconds: 60 * 60 * 24 * 365 },
    { label: "month", seconds: 60 * 60 * 24 * 30 },
    { label: "week", seconds: 60 * 60 * 24 * 7 },
    { label: "day", seconds: 60 * 60 * 24 },
    { label: "hour", seconds: 60 * 60 },
    { label: "minute", seconds: 60 },
    { label: "second", seconds: 1 }
  ];

  for (const unit of units) {
    const value = Math.floor(abs / unit.seconds);
    if (value >= 1) {
      const plural = value > 1 ? "s" : "";
      return `${value} ${unit.label}${plural} ago`;
    }
  }

  return "just now";
}

