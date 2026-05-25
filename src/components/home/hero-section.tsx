"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

import { Container } from "@/components/shared/container";
import { IMAGES, SITE } from "@/lib/constants";

const HERO_MARKERS = ["Infrastructure", "Investment", "Community impact"];

export function HeroSection() {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 600], ["0%", "25%"]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.35]);

  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-brand">
      <motion.div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{
          y: backgroundY,
          opacity,
          backgroundImage: `linear-gradient(180deg, rgba(0,18,34,0.7) 0%, rgba(0,32,70,0.52) 42%, rgba(0,19,36,0.92) 100%), linear-gradient(90deg, rgba(0,32,70,0.78) 0%, transparent 45%, rgba(0,0,0,0.2) 100%), url('${IMAGES.heroHome}')`,
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:80px_80px]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-brand to-transparent" />
      <Container className="relative z-10 py-24 md:py-32">
        <motion.div
          className="mx-auto max-w-5xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-secondary">
            {SITE.legalName}
          </p>
          <h1 className="mx-auto max-w-5xl text-4xl font-semibold leading-[1.05] tracking-tight text-on-primary md:text-6xl lg:text-7xl">
            Accelerating Infrastructure.
            <br />
            <span className="text-on-primary/85">Empowering Communities.</span>
            <br />
            Building the Future.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-on-primary/75 md:text-lg">
            A global community development and infrastructure acceleration company — headquartered
            in the United States and Africa.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex h-12 min-w-[180px] items-center justify-center rounded-full bg-secondary px-8 text-sm font-semibold text-on-secondary-button transition-all hover:brightness-110 hover:shadow-lg"
            >
              What We Do
            </Link>
            <Link
              href="/about#leadership"
              className="inline-flex h-12 min-w-[180px] items-center justify-center rounded-full border border-on-primary/25 bg-white/5 px-8 text-sm font-semibold text-on-primary backdrop-blur-sm transition-all hover:bg-white/10"
            >
              Our Leadership
            </Link>
          </div>
          <div className="mx-auto mt-14 grid max-w-3xl gap-px overflow-hidden rounded-lg border border-white/15 bg-white/10 text-left backdrop-blur-md sm:grid-cols-3">
            {HERO_MARKERS.map((marker) => (
              <div key={marker} className="bg-brand/35 px-5 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-secondary/90">
                  Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-on-primary">{marker}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
