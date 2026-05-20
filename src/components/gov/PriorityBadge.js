import { cn } from "@/lib/utils";

const MAP = {
  High: "bg-danger-theme/15 text-danger border-danger-theme/30",
  Medium: "bg-warning-theme/15 text-warning border-warning-theme/30",
  Low: "bg-accent-theme/12 text-theme border-muted",
};

export function PriorityBadge({ priority, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
        MAP[priority] ?? MAP.Low,
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-90" />
      {priority}
    </span>
  );
}
