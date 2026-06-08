"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/motion/reveal";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { PageSeo } from "@/components/seo/page-seo";
import { InvestmentAreasSection } from "@/components/services/investment-areas-section";
import { COMPANY } from "@/lib/content";
import { IMAGES, SECTORS } from "@/lib/constants";
import { buildServicesItemListSchema } from "@/lib/seo";

const SECTOR_IMAGES: Record<string, string> = {
  technology: IMAGES.energy,
  education: IMAGES.crossSectorCooperation,
  healthcare: IMAGES.healthcare,
  agriculture: IMAGES.agroProcessing,
};

export default function ServicesPage() {
  return (
    <>
      <PageSeo
        path="/services"
        title="What We Do"
        description={COMPANY.whatWeDo}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "What We Do", path: "/services" },
        ]}
        extraSchema={[buildServicesItemListSchema()]}
      />
      <Header />
      <main className="pt-[80px]">
        <section className="services-hero-gradient relative overflow-hidden py-24 md:py-28">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:80px_80px]" />
          <Container className="relative z-10">
            <Reveal className="max-w-4xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                What We Do
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-on-primary md:text-6xl md:leading-[1.05]">
                Transformational projects for stronger communities
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-primary/75">
                {COMPANY.whatWeDo}
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="section-padding">
          <Container className="space-y-16">
            {SECTORS.map((sector, index) => (
              <motion.article
                key={sector.id}
                id={sector.id}
                className="bento-card scroll-mt-28 overflow-hidden"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <div
                  className={`grid gap-0 ${index % 2 === 1 ? "lg:grid-cols-2" : "lg:grid-cols-2"}`}
                >
                  <div
                    className={`relative min-h-[300px] lg:min-h-[420px] ${index % 2 === 1 ? "lg:order-2" : ""}`}
                  >
                    <Image
                      src={SECTOR_IMAGES[sector.id]}
                      alt={sector.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand/50 to-transparent lg:bg-gradient-to-r" />
                  </div>
                  <div
                    className={`flex flex-col justify-center p-8 md:p-12 lg:p-14 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-brand text-on-primary shadow-[0_12px_30px_rgba(0,32,70,0.18)]">
                      <MaterialIcon name={sector.icon} />
                    </div>
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                      {sector.name}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-on-surface-variant">
                      {sector.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </Container>
        </section>

        <InvestmentAreasSection />

        <section className="section-padding bg-surface-container-low/60">
          <Container>
            <Reveal>
              <SectionHeader
                eyebrow="Partnership"
                title="Turn ideas into action"
                description={COMPANY.commitment}
                className="mx-auto max-w-3xl text-center"
              />
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-8 text-sm font-semibold text-on-primary hover:brightness-110"
                >
                  Partner With Us
                </Link>
                <Link
                  href="/about#leadership"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-border px-8 text-sm font-semibold text-foreground hover:bg-muted"
                >
                  Meet Our Advisors
                </Link>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
