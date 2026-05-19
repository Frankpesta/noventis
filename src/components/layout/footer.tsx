import Link from "next/link";

import { FooterSocial } from "@/components/layout/footer-social";
import { SiteLogo } from "@/components/shared/site-logo";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Container } from "@/components/shared/container";
import {
  CONTACT_EMAIL,
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
  getCurrentYear,
  OFFICES,
  SECTORS,
  SITE,
} from "@/lib/constants";

export function Footer() {
  const year = getCurrentYear();

  return (
    <footer className="border-t border-white/10 bg-brand text-on-primary" role="contentinfo">
      <Container className="py-14 md:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <SiteLogo onBrand size="footer" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-on-primary/65">{SITE.tagline}</p>
            <FooterSocial className="mt-6" />
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <FooterHeading>Company</FooterHeading>
            <FooterLinkList links={FOOTER_COMPANY_LINKS} />
          </div>

          {/* Sectors */}
          <div className="lg:col-span-2">
            <FooterHeading>What We Do</FooterHeading>
            <FooterLinkList links={SECTORS.map((s) => ({ label: s.name, href: s.href }))} />
          </div>

          {/* Contact & offices */}
          <div className="sm:col-span-2 lg:col-span-4">
            <FooterHeading>Contact</FooterHeading>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm text-on-primary/75 transition-colors hover:text-secondary"
            >
              <MaterialIcon name="mail" className="text-base text-secondary" />
              {CONTACT_EMAIL}
            </a>
            <div className="mt-6 space-y-5">
              {OFFICES.map((office) => (
                <div key={office.id} className="text-sm">
                  <p className="font-medium text-on-primary">{office.label}</p>
                  <p className="mt-1 whitespace-pre-line leading-relaxed text-on-primary/60">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/15">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-center md:flex-row md:text-left">
          <p className="text-xs text-on-primary/50">
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-on-primary/50 transition-colors hover:text-on-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">{children}</h2>
  );
}

function FooterLinkList({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <ul className="space-y-2.5">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="text-sm text-on-primary/70 transition-colors hover:text-on-primary"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
