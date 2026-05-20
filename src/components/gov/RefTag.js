import { cn } from "@/lib/utils";

export function RefTag({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-muted bg-surface px-1.5 py-0.5 font-mono text-xs font-medium uppercase tracking-wide text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
