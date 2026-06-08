"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { MaterialIcon } from "@/components/shared/material-icon";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/motion/reveal";
import { INVESTMENT_AREAS } from "@/lib/constants";

export function InvestmentAreasSection() {
  return (
    <section id="investment-interests" className="section-padding bg-surface-container-low/50 scroll-mt-24">
      <Container>
        <Reveal className="mb-16 md:mb-20">
          <SectionHeader
            align="center"
            eyebrow="Holdings Portfolio"
            title="Our investment interests"
            description="Noventis Holdings maintains strategic investment interests across high-impact industries — from energy infrastructure and critical minerals to agro-processing and cross-sector development partnerships."
            className="mx-auto max-w-3xl"
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INVESTMENT_AREAS.map((area, index) => (
            <motion.article
              key={area.id}
              className="group overflow-hidden rounded-xl border border-border/60 bg-card shadow-[0_8px_32px_rgba(0,32,70,0.07)] transition-shadow hover:shadow-[0_16px_48px_rgba(0,32,70,0.13)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={area.image}
                  alt={area.name}
                  fill
                  className="object-cover object-center transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-brand/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-on-primary backdrop-blur-md">
                    <MaterialIcon name={area.icon} className="text-base" />
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary/90">
                    {area.subtitle}
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-on-primary">
                    {area.name}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {area.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
