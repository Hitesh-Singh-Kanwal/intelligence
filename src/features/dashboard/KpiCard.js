import { cn } from "@/lib/utils";

export function KpiCard({ label, value, hint, icon: Icon, trend }) {
  return (
    <div className="stat-card rounded-lg p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">
            {label}
          </div>
          <div className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-theme">
            {value}
          </div>
          {hint ? <div className="mt-1 text-sm text-muted leading-snug">{hint}</div> : null}
          {trend ? (
            <div
              className={cn(
                "mt-2 text-xs font-medium tabular-nums",
                trend.positive ? "text-success" : "text-danger"
              )}
            >
              {trend.positive ? "▲" : "▼"} {trend.label}
            </div>
          ) : null}
        </div>
        {Icon ? (
          <div className="icon-brand h-9 w-9 rounded-md grid place-items-center shrink-0">
            <Icon className="h-4 w-4" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
