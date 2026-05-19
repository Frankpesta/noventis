import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { OfficeMap } from "@/components/contact/office-map";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Float, Reveal } from "@/components/motion/reveal";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Container } from "@/components/shared/container";
import { CONTACT_EMAIL, OFFICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <>
      <Header variant="contact" />
      <main className="min-h-screen pt-[80px]">
        <section className="header-gradient py-20 md:py-28">
          <Container>
            <Reveal>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                Contact
              </p>
              <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-on-primary md:text-5xl md:leading-[1.1]">
                Global presence,
                <br />
                <span className="text-on-primary/80">personal commitment.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-on-primary/70">
                Connect with our team across technology, education, healthcare, and agriculture —
                with offices in the United States and Nigeria.
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="relative z-10 -mt-12 pb-24">
          <Container>
            <div className="grid gap-8 lg:grid-cols-12">
              <Float className="lg:col-span-7" delay={0.1}>
                <div className="premium-card p-8 md:p-10">
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground">Get in touch</h2>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                    A representative from the relevant sector team will respond within 24 hours.
                  </p>
                  <div className="mt-8">
                    <ContactForm />
                  </div>
                </div>
              </Float>

              <div className="space-y-6 lg:col-span-5">
                <Float delay={0}>
                  <div className="premium-card p-8">
                    <MaterialIcon name="corporate_fare" className="mb-4 text-2xl text-secondary" />
                    <h3 className="mb-6 text-lg font-semibold text-foreground">Our offices</h3>
                    <div className="space-y-8">
                      {OFFICES.map((office) => (
                        <div key={office.id} className="flex gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-low">
                            <MaterialIcon name={office.icon} className="text-lg text-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{office.label}</p>
                            <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-on-surface-variant">
                              {office.address}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="mt-8 flex items-center gap-3 border-t border-outline-variant/60 pt-6 text-sm text-foreground transition-colors hover:text-secondary"
                    >
                      <MaterialIcon name="mail" />
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </Float>
              </div>
            </div>
          </Container>
        </section>

        <Container className="pb-24">
          <Reveal>
            <OfficeMap />
          </Reveal>
        </Container>
      </main>
      <Footer />
    </>
  );
}
