import Image from "next/image";
import type { Metadata } from "next";

import { LeaderCard } from "@/components/about/leader-card";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { PageSeo } from "@/components/seo/page-seo";
import { COMPANY, LEADERSHIP_GROUPS } from "@/lib/content";
import { IMAGES, SECTORS, SITE } from "@/lib/constants";
import { createPageMetadata, getOrganizationId } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description: `${COMPANY.intro} Meet our global leadership and advisory team.`,
  path: "/about",
  keywords: [
    "about Noventis Holdings",
    "leadership team",
    "global advisors",
    "community development leadership",
  ],
});

function buildLeadershipPersonSchemas() {
  return LEADERSHIP_GROUPS.flatMap((group) =>
    group.leaders.map((leader) => ({
      "@type": "Person" as const,
      name: leader.name,
      jobTitle: leader.role,
      description: leader.bio.slice(0, 280),
      worksFor: { "@id": getOrganizationId() },
    })),
  );
}

export default function AboutPage() {
  return (
    <>
      <PageSeo
        path="/about"
        title="About Us"
        description={`${COMPANY.intro} Meet our global leadership and advisory team.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
        extraSchema={buildLeadershipPersonSchemas()}
      />
      <Header />
      <main className="pt-[80px]">
        <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-brand py-24">
          <div className="absolute inset-0 opacity-20">
            <Image src={IMAGES.aboutHero} alt="" fill className="object-cover" priority />
          </div>
          <Container className="relative z-10">
            <Reveal>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                About {SITE.legalName}
              </p>
              <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-on-primary md:text-5xl md:leading-[1.1]">
                {SITE.tagline}
              </h1>
            </Reveal>
          </Container>
        </section>

        <section className="section-padding">
          <Container>
            <Reveal>
              <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-on-surface-variant md:text-lg">
                <p>{COMPANY.intro}</p>
                <p>{COMPANY.mission}</p>
              </div>
            </Reveal>
          </Container>
        </section>

        <section className="section-padding bg-surface-container-low/60">
          <Container>
            <Reveal className="mb-12">
              <SectionHeader
                eyebrow="What We Do"
                title="Four core sectors"
                description={COMPANY.whatWeDo}
              />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {SECTORS.map((sector) => (
                <Reveal key={sector.id}>
                  <div className="rounded-lg border border-border/60 bg-card p-8 shadow-[0_14px_44px_rgba(0,32,70,0.06)]">
                    <h3 className="text-lg font-semibold text-foreground">{sector.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                      {sector.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-padding">
          <Container>
            <Reveal>
              <SectionHeader
                eyebrow="Global Reach"
                title="Our global approach"
                description={COMPANY.globalApproach}
              />
            </Reveal>
          </Container>
        </section>

        <section className="section-padding bg-brand text-on-primary">
          <Container>
            <Reveal>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                Our Commitment
              </p>
              <p className="max-w-3xl text-xl font-medium leading-relaxed text-on-primary/90 md:text-2xl">
                {COMPANY.commitment}
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="section-padding">
          <Container>
            <Reveal className="mb-12">
              <SectionHeader
                eyebrow="Holdings Portfolio"
                title="Our interests at a glance"
                description="Noventis Holdings maintains a diversified portfolio of investment interests spanning energy, critical minerals, responsible mining, agro-processing, industrial value chains, and cross-sector development initiatives."
              />
            </Reveal>
            <Reveal>
              <div className="relative overflow-hidden rounded-xl border border-border/60 shadow-[0_24px_64px_rgba(0,32,70,0.12)]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={IMAGES.noventisInterests}
                    alt="Noventis Holdings LLC investment interests overview"
                    fill
                    className="object-contain object-center"
                    sizes="(max-width: 768px) 100vw, 90vw"
                  />
                </div>
              </div>
              <p className="mt-5 text-center text-sm text-on-surface-variant">
                Noventis Holdings LLC — Areas of investment interest and strategic focus
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="section-padding" id="leadership">
          <Container>
            <Reveal className="mb-16 max-w-3xl">
              <SectionHeader
                eyebrow="Leadership"
                title="Global Leadership & Advisory Team"
                description={`${COMPANY.leadershipIntro} ${COMPANY.leadershipCollective}`}
              />
            </Reveal>

            <div className="space-y-20">
              {LEADERSHIP_GROUPS.map((group) => (
                <div key={group.id}>
                  <Reveal>
                    <h3 className="mb-8 border-b border-outline-variant/60 pb-4 text-xl font-semibold tracking-tight text-foreground">
                      {group.title}
                    </h3>
                  </Reveal>
                  <div className="grid gap-8 md:grid-cols-2">
                    {group.leaders.map((leader) => (
                      <Reveal key={leader.id}>
                        <LeaderCard leader={leader} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
