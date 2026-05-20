import { cn } from "@/lib/utils";

const MAP = {
  Info: "bg-accent-theme/15 text-theme border-muted",
  Warning: "bg-warning-theme/15 text-warning border-warning-theme/30",
  Critical: "bg-danger-theme/15 text-danger border-danger-theme/30",
};

export function SeverityLabel({ severity, className }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
        MAP[severity] ?? MAP.Info,
        className
      )}
    >
      {severity}
    </span>
  );
}
