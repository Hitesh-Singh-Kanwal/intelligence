import { format, parseISO } from "date-fns";

export function formatTs(isoString) {
  try {
    const d = typeof isoString === "string" ? parseISO(isoString) : isoString;
    return format(d, "dd MMM yyyy • HH:mm");
  } catch {
    return String(isoString ?? "");
  }
}

export function clampText(input, max = 140) {
  const s = String(input ?? "");
  if (s.length <= max) return s;
  return `${s.slice(0, Math.max(0, max - 1))}…`;
}

