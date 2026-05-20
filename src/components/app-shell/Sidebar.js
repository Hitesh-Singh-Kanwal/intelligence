"use client";

import { useMemo, useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { AppMark } from "./AppMark";
import { SidebarNav } from "./SidebarNav";

export function Sidebar({ className }) {
  const [collapsed, setCollapsed] = useState(false);
  const widthClass = useMemo(() => (collapsed ? "w-[80px]" : "w-[272px]"), [collapsed]);

  return (
    <aside
      className={cn(
        "hidden md:flex h-full min-h-0 shrink-0 border-r border-sidebar-border bg-sidebar shadow-gov z-20 overflow-hidden",
        widthClass,
        className
      )}
    >
      <div className="flex h-full min-h-0 w-full flex-col gap-1.5 p-2.5">
        {collapsed ? (
          <div className="flex flex-col items-center gap-2 px-0 py-1">
            <AppMark compact />
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0 rounded-md border border-sidebar-border bg-card text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 px-1 py-1">
            <AppMark compact={false} />
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 rounded-lg text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </Button>
          </div>
        )}

        <Separator className="bg-sidebar-border" />

        <div className="flex-1 overflow-y-auto py-1 -mx-1 px-1">
          <SidebarNav compact={collapsed} />
        </div>

        <div className="mt-auto">
          <Separator className="bg-sidebar-border" />
          {!collapsed ? (
            <div className="mt-2 rounded-lg border border-sidebar-border bg-theme p-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                Active session
              </div>
              <div className="mt-1.5 text-sm font-semibold text-theme">Insp. R. Mehra</div>
              <div className="mt-0.5 font-mono text-sm text-muted">DP-SC-0217</div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-success-theme/15 px-2 py-0.5 text-xs font-medium text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success-theme" />
                Online
              </div>
            </div>
          ) : (
            <div className="mt-3 flex justify-center py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-success-theme ring-4 ring-success-theme/20" />
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
