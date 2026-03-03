import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { faq, services } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Producer services for film, TV, and digital projects, including development, production management, and post-delivery oversight.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Services"
        title="Producing support from concept to release."
        subtitle="Built for directors, creative teams, and production companies that need disciplined execution with cinematic standards."
        image="https://picsum.photos/seed/services-banner-emily/2200/1200"
      />

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="What Emily can lead."
            subtitle="Modular services that can slot into a full production pipeline or support a single phase."
            light
          />
        </Reveal>
        <div className="mt-10 grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={100 * (index + 1)}>
              <article className="h-full rounded-[1.75rem] border border-black/10 bg-white p-6">
                <h3 className="font-serif text-3xl leading-[0.95] text-coal">{service.title}</h3>
                <ul className="mt-5 space-y-2">
                  {service.list.map((item) => (
                    <li key={item} className="border-l border-copper/50 pl-3 text-sm leading-relaxed text-coal/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-mist/70 py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How Engagements Work"
              title="Simple structure, clear accountability."
              subtitle="Most projects run in three phases to keep progress visible and decisions clean."
              light
            />
          </Reveal>
          <div className="mt-8 grid auto-rows-fr gap-5 lg:grid-cols-3">
            {[
              {
                step: "Phase 1",
                title: "Discovery + Scope",
                text: "Creative goals, production constraints, timeline targets, and staffing plan.",
              },
              {
                step: "Phase 2",
                title: "Production Execution",
                text: "Schedules, communication flows, on-set leadership, and continuity safeguards.",
              },
              {
                step: "Phase 3",
                title: "Post + Delivery",
                text: "Editorial notes, final polish, cut-down planning, and release readiness.",
              },
            ].map((phase, index) => (
              <Reveal key={phase.title} delay={90 * (index + 1)}>
                <article className="h-full rounded-[1.75rem] border border-black/10 bg-white p-6">
                  <p className="text-xs tracking-[0.04em] text-ember">{phase.step}</p>
                  <h3 className="mt-3 font-serif text-3xl leading-[0.95] text-coal">{phase.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-coal/75">{phase.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions."
            subtitle="Use this section as a launch-ready placeholder for client-facing project expectations."
            light
          />
        </Reveal>
        <div className="mt-8 grid auto-rows-fr gap-4">
          {faq.map((item, index) => (
            <Reveal key={item.question} delay={80 * (index + 1)}>
              <article className="h-full rounded-[1.75rem] border border-black/10 bg-white p-5">
                <h3 className="font-serif text-3xl leading-[0.95] text-coal">{item.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-coal/75">{item.answer}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={300}>
          <div className="mt-10">
            <Link
              href="/contact"
              className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-coal transition hover:bg-ember hover:text-porcelain"
            >
              Request Availability
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
