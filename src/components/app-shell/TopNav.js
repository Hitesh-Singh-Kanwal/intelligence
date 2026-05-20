"use client";

import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { titleForPath } from "@/lib/routes";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { AppBreadcrumbs } from "./AppBreadcrumbs";
import { MobileSidebar } from "./MobileSidebar";

export function TopNav({ breadcrumb }) {
  const [q, setQ] = useState("");
  const initials = useMemo(() => "RM", []);
  const pathname = usePathname();
  const computed = useMemo(() => titleForPath(pathname), [pathname]);

  return (
    <header className="sticky top-0 z-30 glass-card">
      <div className="flex flex-col gap-1.5 px-4 py-2 shrink-0">
        <div className="flex items-center gap-3">
          <MobileSidebar />

          <div className="hidden sm:flex flex-col min-w-0 flex-1">
            <div className="text-sm font-semibold text-theme truncate">{breadcrumb || computed}</div>
            <AppBreadcrumbs />
          </div>

          <div className="ml-auto flex items-center gap-1">
            <div className={cn("relative hidden lg:block", "w-[340px] max-w-[34vw]")}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search case ID, officer, lead…"
                className="h-9 pl-9 rounded-md bg-theme border-muted text-theme placeholder:text-muted focus-visible:ring-theme text-sm"
              />
            </div>

            <ThemeToggle className="h-9 w-9 text-muted hover:text-theme hover-theme" />

            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-muted hover:text-theme hover-theme"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-danger-theme" />
              <span className="sr-only">Notifications</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 px-2 h-9 text-muted hover:text-theme hover-theme">
                  <Avatar className="h-8 w-8 border border-muted">
                    <AvatarFallback className="bg-surface text-theme text-xs font-semibold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden xl:flex flex-col items-start leading-tight">
                    <div className="text-xs text-muted">Insp. R. Mehra</div>
                    <div className="text-sm font-medium text-theme font-mono">DP-SC-0217</div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-surface border-muted text-theme" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="text-sm font-medium text-theme">Insp. R. Mehra</div>
                  <div className="text-xs text-muted font-mono">DP-SC-0217</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border-muted" />
                <DropdownMenuItem className="cursor-pointer" asChild>
                  <Link href="/settings">Profile settings</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer" asChild>
                  <Link href="/settings">Security</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border-muted" />
                <DropdownMenuItem className="cursor-pointer text-danger" asChild>
                  <Link href="/login">End session</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="lg:hidden relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search…"
            className="h-9 pl-9 rounded-md bg-theme border-muted text-theme placeholder:text-muted focus-visible:ring-theme text-sm"
          />
        </div>
      </div>
    </header>
  );
}
