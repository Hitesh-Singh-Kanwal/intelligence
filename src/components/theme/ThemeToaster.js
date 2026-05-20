"use client";

import { useTheme } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

export function ThemeToaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      theme={resolvedTheme === "light" ? "light" : "dark"}
      position="top-right"
      richColors
    />
  );
}
