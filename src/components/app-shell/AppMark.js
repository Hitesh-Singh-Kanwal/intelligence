import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppMark({ compact = false, tone = "sidebar" }) {
  const title =
    tone === "sidebar" ? "text-sidebar-foreground" : "text-theme";
  const subtitle =
    tone === "sidebar"
      ? "text-sidebar-foreground/65"
      : "text-muted";

  return (
    <div className="flex items-center gap-2.5">
      <div className="icon-brand h-8 w-8 rounded-md grid place-items-center shrink-0">
        <Shield className="h-4 w-4" />
      </div>
      {!compact ? (
        <div className="leading-tight min-w-0">
          <div className={cn("text-sm font-semibold tracking-tight", title)}>IILMS</div>
          <div className={cn("text-xs truncate", subtitle)}>
            Delhi Police • Special Cell
          </div>
        </div>
      ) : null}
    </div>
  );
}
