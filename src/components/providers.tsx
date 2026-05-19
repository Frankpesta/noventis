"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

function ThemeTransitionManager() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("transition-theme");
    const timer = window.setTimeout(() => root.classList.remove("transition-theme"), 250);
    return () => window.clearTimeout(timer);
  }, [resolvedTheme]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ThemeTransitionManager />
      {children}
      <Toaster position="top-center" richColors />
    </ThemeProvider>
  );
}
