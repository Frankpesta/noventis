"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

import { Container } from "@/components/shared/container";
import { IMAGES, SITE } from "@/lib/constants";

export function HeroSection() {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 600], ["0%", "25%"]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.35]);

  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-brand">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          y: backgroundY,
          opacity,
          backgroundImage: `linear-gradient(180deg, rgba(0,20,40,0.75) 0%, rgba(0,32,70,0.55) 50%, rgba(0,32,70,0.88) 100%), url('${IMAGES.heroHome}')`,
        }}
      />
      <Container className="relative z-10 py-28 text-center md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-secondary">
            {SITE.legalName}
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-on-primary md:text-5xl lg:text-6xl">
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
        </motion.div>
      </Container>
    </section>
  );
}
