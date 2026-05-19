"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { MobileNavSheet, MobileNavTrigger } from "@/components/layout/mobile-nav-sheet";
import { SiteLogo } from "@/components/shared/site-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type HeaderVariant = "home" | "default" | "contact";

export function Header({ variant = "default" }: { variant?: HeaderVariant }) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  const isHome = variant === "home";
  const isContact = variant === "contact";

  const partnerButtonClass = cn(
    "hidden rounded-full px-5 py-2 text-sm font-semibold transition-all md:inline-flex",
    isContact
      ? "bg-secondary text-on-secondary-button hover:brightness-110"
      : "bg-brand text-on-primary hover:brightness-110",
  );

  const navActions = (
    <div className="flex items-center gap-2 sm:gap-3">
      <ThemeToggle variant={isContact ? "on-dark" : "default"} />
      <Link href="/contact" className={partnerButtonClass}>
        Partner With Us
      </Link>
    </div>
  );

  if (isContact) {
    return (
      <>
        <header className="header-gradient fixed top-0 z-50 w-full border-b border-white/10">
          <nav className="mx-auto flex h-[80px] max-w-max-width items-center justify-between gap-4 px-margin-mobile md:px-margin-desktop">
            <SiteLogo onBrand priority />
            <div className="hidden items-center gap-6 md:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm transition-colors",
                    pathname === link.href
                      ? "font-semibold text-secondary"
                      : "text-on-primary/75 hover:text-on-primary",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {navActions}
            </div>
            <MobileNavTrigger
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              className="text-on-primary/90 hover:bg-white/10 hover:text-on-primary md:hidden"
            />
          </nav>
        </header>
        <MobileNavSheet open={mobileOpen} onOpenChange={setMobileOpen} variant="on-dark" />
      </>
    );
  }

  const headerSurface = cn(
    "border-b backdrop-blur-xl transition-all duration-300",
    isHome
      ? scrolled
        ? "border-border/80 bg-background/95 shadow-sm"
        : "border-transparent bg-background/80"
      : "border-border/60 bg-background/95",
  );

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 z-50 w-full",
          headerSurface,
          isHome && (scrolled ? "h-[72px]" : "h-[80px]"),
          !isHome && "h-[80px]",
        )}
      >
        <div className="mx-auto flex h-full max-w-max-width items-center justify-between gap-4 px-margin-mobile md:px-margin-desktop">
          <SiteLogo priority />

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm transition-colors",
                  pathname === link.href
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <div className="hidden items-center gap-2 md:flex">{navActions}</div>
            <MobileNavTrigger
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              className="text-muted-foreground hover:text-foreground"
            />
          </div>
        </div>
      </motion.header>
      <MobileNavSheet open={mobileOpen} onOpenChange={setMobileOpen} />
    </>
  );
}
