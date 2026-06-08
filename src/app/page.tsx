import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { HeroSection } from "@/components/home/hero-section";
import { CommitmentSection } from "@/components/home/core-values-section";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { SectorCard } from "@/components/shared/sector-card";
import { PageSeo } from "@/components/seo/page-seo";
import { COMPANY } from "@/lib/content";
import { IMAGES, SECTORS } from "@/lib/constants";
import { buildServicesItemListSchema, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Community Development & Infrastructure Acceleration",
  description:
    "Noventis Holdings accelerates infrastructure and empowers communities across the USA and Africa through technology, education, healthcare, and agriculture.",
  path: "/",
  keywords: [
    "infrastructure acceleration",
    "community empowerment",
    "USA Africa partnerships",
  ],
});

const SECTOR_IMAGES = [
  IMAGES.energy,
  IMAGES.crossSectorCooperation,
  IMAGES.healthcare,
  IMAGES.agroProcessing,
] as const;

const IMPACT_MARKERS = [
  { value: "4", label: "Core sectors" },
  { value: "2", label: "Continents connected" },
  { value: "1", label: "Integrated mission" },
] as const;

export default function HomePage() {
  return (
    <>
      <PageSeo
        path="/"
        title="Community Development & Infrastructure Acceleration"
        description={COMPANY.intro}
        extraSchema={[buildServicesItemListSchema()]}
      />
      <Header variant="home" />
      <main className="pt-[80px]">
        <HeroSection />

        <section className="subtle-mesh section-padding">
          <Container>
            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
              <Reveal>
                <SectionHeader
                  eyebrow="Who We Are"
                  title="Community development at global scale"
                  description={COMPANY.intro}
                />
                <p className="mt-6 text-base leading-relaxed text-on-surface-variant">{COMPANY.mission}</p>
                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center text-sm font-semibold text-foreground hover:text-secondary"
                >
                  About Noventis Holdings →
                </Link>
              </Reveal>
              <Reveal delay={0.15} className="relative">
                <div className="absolute -left-8 top-10 hidden h-40 w-32 border border-secondary/40 lg:block" />
                <div className="absolute -bottom-8 -right-8 hidden h-48 w-40 bg-brand lg:block" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-[0_32px_80px_rgba(0,32,70,0.18)]">
                  <Image
                    src={IMAGES.crossSectorCooperation}
                    alt="Community and infrastructure development"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand/35 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 rounded-lg border border-white/20 bg-white/12 p-5 text-on-primary backdrop-blur-md">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-secondary">
                      Global execution
                    </p>
                    <p className="mt-2 text-sm font-medium leading-relaxed">
                      Connecting public, private, and community stakeholders into practical development programs.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <section className="border-y border-border/70 bg-card">
          <Container>
            <div className="grid gap-px bg-border/70 md:grid-cols-3">
              {IMPACT_MARKERS.map((marker) => (
                <Reveal key={marker.label}>
                  <div className="bg-card px-6 py-8 text-center md:py-10">
                    <p className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                      {marker.value}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
                      {marker.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-padding bg-surface-container-low/50">
          <Container>
            <Reveal className="mb-16 md:mb-20">
              <SectionHeader
                align="center"
                eyebrow="What We Do"
                title="Four core sectors"
                description={COMPANY.whatWeDo}
                className="mx-auto"
              />
            </Reveal>
            <div className="grid gap-8 sm:grid-cols-2 sm:gap-9 lg:gap-10">
              {SECTORS.map((sector, i) => (
                <SectorCard
                  key={sector.id}
                  name={sector.name}
                  description={sector.description}
                  image={SECTOR_IMAGES[i]}
                  icon={sector.icon}
                  href={sector.href}
                  index={i}
                  featured
                />
              ))}
            </div>
          </Container>
        </section>

        <section className="section-padding bg-[linear-gradient(180deg,var(--surface),var(--surface-container-low))]">
          <Container>
            <Reveal className="mx-auto max-w-4xl rounded-lg border border-border/70 bg-card px-8 py-12 text-center shadow-[0_18px_56px_rgba(0,32,70,0.08)] md:px-12">
              <SectionHeader
                eyebrow="Global Reach"
                title="USA & Africa, one mission"
                description={COMPANY.globalApproach}
                className="mx-auto max-w-3xl"
              />
            </Reveal>
          </Container>
        </section>

        <section className="section-padding">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal>
                <SectionHeader
                  eyebrow="Holdings Portfolio"
                  title="Strategic investment interests"
                  description="Beyond community development, Noventis Holdings maintains a diversified portfolio of investment interests — spanning energy infrastructure, critical minerals, responsible mining, agro-processing, industrial value chains, and cross-sector partnerships."
                />
                <Link
                  href="/services#investment-interests"
                  className="mt-8 inline-flex items-center text-sm font-semibold text-foreground hover:text-secondary"
                >
                  Explore our portfolio →
                </Link>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="overflow-hidden rounded-xl border border-border/60 shadow-[0_18px_56px_rgba(0,32,70,0.10)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={IMAGES.noventisInterests}
                      alt="Noventis Holdings investment interests"
                      fill
                      className="object-contain object-center"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <CommitmentSection />

        <section className="section-padding bg-card">
          <Container className="text-center">
            <Reveal className="mx-auto max-w-4xl">
              <SectionHeader
                align="center"
                eyebrow="Leadership"
                title="Global Leadership & Advisory Team"
                description="Distinguished advisors across healthcare, education, technology, policy, and investment."
                className="mx-auto"
              />
              <Link
                href="/about#leadership"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-brand px-8 text-sm font-semibold text-on-primary transition-all hover:brightness-110"
              >
                Meet the team
              </Link>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
