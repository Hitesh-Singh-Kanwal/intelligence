import { cn } from "@/lib/utils";
import { RefTag } from "./RefTag";

export function SectionPanel({
  title,
  refCode,
  description,
  count,
  right,
  children,
  className,
  noPadding = false,
}) {
  return (
    <section
      className={cn(
        "rounded-lg border border-muted bg-card shadow-gov overflow-hidden panel-accent",
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-muted bg-surface px-4 py-2.5">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-semibold text-theme">{title}</h2>
            {refCode ? <RefTag>{refCode}</RefTag> : null}
            {typeof count === "number" ? (
              <span className="text-sm text-muted tabular-nums font-mono">
                ({count})
              </span>
            ) : null}
          </div>
          {description ? (
            <p className="text-xs text-muted leading-relaxed max-w-2xl">{description}</p>
          ) : null}
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      <div className={noPadding ? "" : "p-0"}>{children}</div>
    </section>
  );
}
