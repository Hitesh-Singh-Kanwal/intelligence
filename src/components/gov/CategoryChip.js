import { cn } from "@/lib/utils";

export function CategoryChip({ label, className }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full truncate rounded border border-muted bg-theme px-2 py-0.5 text-sm text-muted",
        className
      )}
    >
      {label}
    </span>
  );
}
