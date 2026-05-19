"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { SiteLogo } from "@/components/shared/site-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type MobileNavSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  variant?: "default" | "on-dark";
};

export function MobileNavSheet({
  open,
  onOpenChange,
  variant = "default",
}: MobileNavSheetProps) {
  const pathname = usePathname();
  const onDark = variant === "on-dark";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-border p-0 sm:max-w-sm [&_[data-slot=sheet-overlay]]:bg-black/50"
      >
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <SheetDescription className="sr-only">Main navigation</SheetDescription>
          <SiteLogo linked={false} size="sheet" />
        </SheetHeader>

        <nav className="flex flex-1 flex-col gap-1 px-4 py-6">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => onOpenChange(false)}
                className={cn(
                  "rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                  active
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <SheetFooter className="gap-4 border-t border-border px-6 py-6">
          <div className="flex w-full items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Appearance</span>
            <ThemeToggle variant={onDark ? "on-dark" : "default"} />
          </div>
          <Link
            href="/contact"
            onClick={() => onOpenChange(false)}
            className={cn(
              "inline-flex h-12 w-full items-center justify-center rounded-full text-sm font-semibold transition-all",
              onDark
                ? "bg-secondary text-on-secondary-button hover:brightness-110"
                : "bg-brand text-on-primary hover:brightness-110",
            )}
          >
            Partner With Us
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function MobileNavTrigger({
  onClick,
  className,
  "aria-expanded": ariaExpanded,
}: {
  onClick: () => void;
  className?: string;
  "aria-expanded"?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn("size-9 shrink-0 md:hidden", className)}
      onClick={onClick}
      aria-label="Open menu"
      aria-expanded={ariaExpanded}
    >
      <Menu className="size-5" />
    </Button>
  );
}
