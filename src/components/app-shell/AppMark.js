import { Shield } from "lucide-react";

export function AppMark({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="icon-brand h-8 w-8 rounded-md grid place-items-center shrink-0">
        <Shield className="h-4 w-4" />
      </div>
      {!compact ? (
        <div className="leading-tight min-w-0">
          <div className="text-sm font-semibold tracking-tight text-sidebar-foreground">IILMS</div>
          <div className="text-xs text-sidebar-foreground/65 truncate">
            Delhi Police • Special Cell
          </div>
        </div>
      ) : null}
    </div>
  );
}
