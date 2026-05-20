"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/constants/nav";
import { cn } from "@/lib/utils";

export function SidebarNav({ compact = false, onNavigate }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-0.5">
      {!compact ? (
        <div className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-widest text-sidebar-foreground/50">
          Operations
        </div>
      ) : null}
      {NAV_ITEMS.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
        const Icon = item.icon;
        return (
          <Link
            key={item.key}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center rounded-md py-1.5 text-sm transition-colors",
              compact ? "justify-center px-0" : "gap-2.5 px-2",
              active
                ? "nav-active"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                active ? "icon-brand" : "sidebar-icon-idle"
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            {!compact ? <span className="truncate font-medium">{item.label}</span> : null}
          </Link>
        );
      })}
    </nav>
  );
}
