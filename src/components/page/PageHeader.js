import { RefTag } from "@/components/gov/RefTag";

export function PageHeader({
  title,
  subtitle,
  meta,
  desk = "Counter Terror Operations Desk",
  lastSync = "20 May 2026, 14:32 IST",
  right,
}) {
  return (
    <header className="rounded-lg border border-muted bg-card shadow-gov overflow-hidden panel-restricted">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-muted bg-surface px-4 py-2 text-sm text-muted">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>
            <span className="font-semibold uppercase tracking-wider">Desk</span>
            <span className="ml-1.5 text-theme">{desk}</span>
          </span>
          <span className="hidden sm:inline opacity-40">|</span>
          <span className="font-mono">Last sync: {lastSync}</span>
        </div>
        <span className="font-semibold uppercase tracking-wider text-warning">
          Restricted
        </span>
      </div>
      <div className="px-4 py-3 md:px-5 md:py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-semibold tracking-tight text-theme md:text-xl">
                {title}
              </h1>
              {meta ? <RefTag>{meta}</RefTag> : null}
            </div>
            {subtitle ? (
              <p className="text-sm leading-relaxed text-muted max-w-3xl">{subtitle}</p>
            ) : null}
          </div>
          {right ? <div className="shrink-0 flex flex-wrap gap-2">{right}</div> : null}
        </div>
      </div>
    </header>
  );
}
