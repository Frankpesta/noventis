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
  IMAGES.technology,
  IMAGES.education,
  IMAGES.healthcare,
  IMAGES.agriculture,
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
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src={IMAGES.aboutCorporate}
                    alt="Community and infrastructure development"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </Reveal>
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

        <section className="section-padding">
          <Container>
            <Reveal>
              <SectionHeader
                eyebrow="Global Reach"
                title="USA & Africa, one mission"
                description={COMPANY.globalApproach}
                className="mx-auto max-w-3xl text-center"
              />
            </Reveal>
          </Container>
        </section>

        <CommitmentSection />

        <section className="section-padding bg-card">
          <Container className="text-center">
            <Reveal>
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
