import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";
import { faq, services } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Producer services for film, TV, and digital projects — development, production management, and post-delivery oversight.",
};

const phases = [
  {
    step: "Phase 01",
    title: "Discovery + Scope",
    text: "Creative goals, production constraints, timeline targets, and staffing plan.",
  },
  {
    step: "Phase 02",
    title: "Production Execution",
    text: "Schedules, communication flows, on-set leadership, and continuity safeguards.",
  },
  {
    step: "Phase 03",
    title: "Post + Delivery",
    text: "Editorial notes, final polish, cut-down planning, and release readiness.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Services"
        title="Producing support from concept to release."
        subtitle="Built for directors, creative teams, and production companies that need disciplined execution with cinematic standards."
        image="https://picsum.photos/seed/services-banner-emily/2200/1200"
        sceneNumber="001"
      />

      {/* ── CAPABILITIES ────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 001 —&nbsp;</span>
                <span className="scene-label text-fog/55">Capabilities</span>
                <div className="h-px w-12 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                What Emily can lead.
              </h2>
              <p className="text-base text-silver/55 leading-relaxed sm:text-lg">
                Modular services that slot into a full production pipeline or support a single phase.
              </p>
            </div>
          </Reveal>

          <div className="grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={100 * (index + 1)}>
                <article className="film-card film-corners relative p-6 h-full">
                  <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0" />
                  <div className="flex items-center gap-2 mb-4">
                    <span className="film-meta text-fog/35">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px flex-1 bg-film/12" />
                  </div>
                  <h3 className="font-serif text-3xl leading-[0.95] text-chalk mb-5">
                    {service.title}
                  </h3>
                  <ul className="space-y-3">
                    {service.list.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-silver/55"
                      >
                        <span className="film-meta text-film/60 mt-[0.15em] flex-shrink-0">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENGAGEMENT PHASES ───────────────────────────── */}
      <section className="py-20 sm:py-24 border-y border-film/10 bg-mist/40">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 002 —&nbsp;</span>
                <span className="scene-label text-fog/55">How Engagements Work</span>
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                Simple structure,<br />clear accountability.
              </h2>
              <p className="text-base text-silver/55 leading-relaxed sm:text-lg">
                Most projects run in three phases to keep progress visible and decisions clean.
              </p>
            </div>
          </Reveal>

          <div className="grid auto-rows-fr gap-5 lg:grid-cols-3">
            {phases.map((phase, index) => (
              <Reveal key={phase.title} delay={90 * (index + 1)}>
                <article className="film-card film-corners relative p-6 h-full">
                  <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0" />
                  <p className="scene-label text-film/65 mb-3">{phase.step}</p>
                  <h3 className="font-serif text-3xl leading-[0.95] text-chalk mb-3">{phase.title}</h3>
                  <p className="text-sm leading-relaxed text-silver/55">{phase.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 003 — FAQ</span>
                <div className="h-px w-12 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                Common questions.
              </h2>
            </div>
          </Reveal>

          <div className="grid auto-rows-fr gap-4">
            {faq.map((item, index) => (
              <Reveal key={item.question} delay={80 * (index + 1)}>
                <article className="film-card relative p-6">
                  <div className="h-px bg-gradient-to-r from-transparent via-film/45 to-transparent absolute top-0 left-0 right-0" />
                  <div className="grid gap-3 sm:grid-cols-[1fr_2fr] sm:gap-8">
                    <h3 className="font-serif text-2xl text-chalk leading-tight">{item.question}</h3>
                    <p className="text-sm leading-relaxed text-silver/55">{item.answer}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={280}>
            <div className="mt-10">
              <Link
                href="/contact"
                className="border border-film/60 bg-film/10 px-8 py-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200 inline-block"
              >
                Request Availability
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
