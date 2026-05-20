import { Shield } from "lucide-react";

export function ClassificationBanner() {
  return (
    <div className="shrink-0 border-b border-muted bg-surface panel-restricted">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-1 text-xs">
        <div className="flex items-center gap-2 text-theme">
          <Shield className="h-3.5 w-3.5 text-warning shrink-0" />
          <span className="font-semibold uppercase tracking-wide text-warning">
            Restricted — Official Use Only
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-muted font-mono text-xs">
          <span>Delhi Police • Special Cell</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline">IILMS</span>
          <span className="hidden lg:inline text-success font-sans font-medium">Audit ON</span>
        </div>
      </div>
    </div>
  );
}
