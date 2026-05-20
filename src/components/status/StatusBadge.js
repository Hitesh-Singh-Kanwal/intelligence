import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const MAP = {
  Active: "bg-success-theme/12 text-success border-success-theme/20",
  Flagged: "bg-danger-theme/12 text-danger border-danger-theme/20",
  Dormant: "bg-warning-theme/12 text-warning border-warning-theme/20",
  Closed: "bg-surface text-muted border-muted",
  "Pending Review": "bg-accent-theme/10 text-theme border-muted",
};

const DOT = {
  Active: "bg-success-theme",
  Flagged: "bg-danger-theme",
  Dormant: "bg-warning-theme",
  Closed: "bg-muted",
  "Pending Review": "bg-accent-theme",
};

export function StatusBadge({ status, className }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 font-medium rounded-md px-2 py-0.5 text-xs uppercase tracking-wide border",
        MAP[status] ?? "bg-surface text-muted border-muted",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", DOT[status] ?? "bg-muted")} />
      {status}
    </Badge>
  );
}
