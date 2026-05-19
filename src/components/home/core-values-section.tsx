"use client";

import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { COMPANY } from "@/lib/content";

export function CommitmentSection() {
  return (
    <section className="relative overflow-hidden bg-brand py-24 text-on-primary md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,208,121,0.08)_0%,_transparent_50%)]" />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
              Our Commitment
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Building people, not just infrastructure
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-on-primary/75 md:text-lg">{COMPANY.commitment}</p>
            <Link
              href="/about"
              className="mt-8 inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Learn more about us
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
