import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";
import { aboutHighlights, timeline } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Emily Murotake: producer profile, working philosophy, and career timeline across film, TV, and digital storytelling.",
};

export default function AboutPage() {
  return (
    <main>
      <PageBanner
        eyebrow="About"
        title="Producer mindset, cinematic discipline."
        subtitle="Emily Murotake brings set-level precision and editorial instinct into every stage of production — from concept through final delivery."
        image="https://picsum.photos/seed/about-emily-banner/2000/1200"
        sceneNumber="001"
      />

      {/* ── PHILOSOPHY ──────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8">

          <Reveal>
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 001 — Philosophy</span>
                <div className="h-px w-10 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-2" />

              <h2 className="font-serif leading-[0.93] text-chalk"
                style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)" }}>
                Production leadership built for high-pressure environments.
              </h2>

              <p className="text-base leading-relaxed text-silver/58 sm:text-lg">
                Emily supports directors and creative teams with the operational backbone required
                to protect story quality under real production pressure. Her approach blends clear
                communication, dependable logistics, and fast decision-making when timing shifts.
              </p>
              <p className="text-base leading-relaxed text-silver/58 sm:text-lg">
                She works across film, TV pilots, and digital campaigns where audiences expect both
                cinematic emotion and modern platform fluency. The goal is always the same: build a
                process strong enough for creativity to stay sharp.
              </p>

              {/* Highlights grid */}
              <div className="grid gap-3 sm:grid-cols-3 pt-4">
                {aboutHighlights.map((item) => (
                  <div key={item.label} className="film-card film-corners p-4 relative">
                    <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent mb-3" />
                    <p className="film-meta text-fog/45 mb-2">{item.label}</p>
                    <p className="text-sm text-chalk leading-snug">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Portrait */}
          <Reveal delay={160}>
            <div className="relative film-card film-corners p-3">
              <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent mb-3" />
              <Image
                src="https://picsum.photos/seed/about-emily-portrait/1200/1500"
                alt="Emily Murotake portrait"
                width={1200}
                height={1500}
                className="card-img-reveal w-full object-cover object-top"
                style={{ height: "clamp(380px, 55vh, 600px)" }}
              />
              {/* Portrait caption */}
              <div className="mt-3 flex items-center gap-3">
                <span className="sprocket" />
                <span className="film-meta text-fog/35">Emily Murotake — Film &amp; TV Producer</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TIMELINE ────────────────────────────────────── */}
      <section className="py-20 sm:py-24 border-y border-film/10 bg-mist/40">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="sprocket" />
              <span className="sprocket" />
              <span className="scene-label">Scene 002 — Career Timeline</span>
              <div className="flex-1 h-px bg-film/12" />
            </div>
            <div className="h-px w-12 bg-film/50 mb-8" />
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] text-chalk mb-10 leading-[0.95]">
              Career Timeline
            </h2>
          </Reveal>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[4.5rem] top-0 bottom-0 w-px bg-film/12 hidden sm:block" />

            <div className="space-y-5">
              {timeline.map((item, index) => (
                <Reveal key={item.year + item.title} delay={80 * (index + 1)}>
                  <article className="film-card film-corners relative grid gap-4 p-5 sm:pl-6 sm:grid-cols-[88px_1fr]">
                    <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0" />
                    <div className="flex flex-col items-start gap-1 sm:items-center sm:pt-1">
                      <p className="font-mono text-[0.62rem] tracking-[0.12em] text-film/75 font-bold">
                        {item.year}
                      </p>
                      {/* Dot on the timeline */}
                      <div className="hidden sm:block h-2 w-2 rounded-full bg-film/50 ring-4 ring-void" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-chalk leading-tight mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-silver/55">{item.detail}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="film-card film-corners relative p-8 sm:p-12">
              <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0" />
              <div className="flex items-center gap-3 mb-6">
                <span className="sprocket" />
                <span className="scene-label text-fog/50">Next Step</span>
              </div>
              <h2 className="max-w-3xl font-serif leading-[0.95] text-chalk mb-8"
                style={{ fontSize: "clamp(2rem,4.5vw,3.5rem)" }}>
                Need a producer who keeps story ambition and practical execution aligned?
              </h2>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="border border-film/60 bg-film/10 px-8 py-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200"
                >
                  Contact Emily
                </Link>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-silver/15 px-8 py-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-silver/55 hover:border-silver/35 hover:text-silver transition-all duration-200"
                >
                  Resume / Reel ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
