"use client";

import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { AppMark } from "./AppMark";
import { SidebarNav } from "./SidebarNav";

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-muted hover:text-theme hover-theme"
        >
          <Menu className="h-4 w-4" />
          <span className="sr-only">Open navigation</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="bg-sidebar border-sidebar-border w-[300px] p-0 text-sidebar-foreground"
      >
        <div className="flex items-center justify-between gap-2 border-b border-sidebar-border p-4">
          <SheetHeader className="text-left">
            <SheetTitle className="text-sidebar-foreground">
              <AppMark />
            </SheetTitle>
          </SheetHeader>
          <ThemeToggle className="text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent" />
        </div>
        <div className="px-2 py-3">
          <SidebarNav onNavigate={() => document?.activeElement?.blur?.()} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
