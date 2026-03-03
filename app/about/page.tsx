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
        subtitle="Emily Murotake brings set-level precision and editorial instinct into every stage of production, from concept through final delivery."
        image="https://picsum.photos/seed/about-emily-banner/2000/1200"
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <Reveal>
          <div className="space-y-5">
            <h2 className="font-serif text-5xl leading-[0.95] text-coal">
              Production leadership built for high-pressure environments.
            </h2>
            <p className="text-base leading-relaxed text-coal/72 sm:text-lg">
              Emily supports directors and creative teams with the operational backbone required
              to protect story quality under real production pressure. Her approach blends clear
              communication, dependable logistics, and fast decision-making when timing shifts.
            </p>
            <p className="text-base leading-relaxed text-coal/72 sm:text-lg">
              She works across film, TV pilots, and digital campaigns where audiences expect both
              cinematic emotion and modern platform fluency. The goal is always the same: build a
              process strong enough for creativity to stay sharp.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {aboutHighlights.map((item) => (
                <article key={item.label} className="cinematic-border rounded-xl p-4">
                  <p className="text-xs tracking-[0.04em] text-fog">{item.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-coal">{item.value}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={180}>
          <div className="rounded-[1.75rem] border border-black/10 bg-white p-4">
            <Image
              src="https://picsum.photos/seed/about-emily-portrait/1200/1500"
              alt="Emily Murotake portrait placeholder"
              width={1200}
              height={1500}
              className="h-[520px] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </Reveal>
      </section>

      <section className="border-y border-black/10 bg-mist/70 py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-4xl text-coal sm:text-5xl">Career Timeline</h2>
          </Reveal>
          <div className="mt-8 grid gap-4">
            {timeline.map((item, index) => (
              <Reveal key={item.year + item.title} delay={80 * (index + 1)}>
                <article className="grid gap-4 rounded-[1.75rem] border border-black/10 bg-white p-5 sm:grid-cols-[120px_1fr]">
                  <p className="text-sm font-semibold tracking-[0.04em] text-ember">{item.year}</p>
                  <div>
                    <h3 className="font-serif text-2xl text-coal">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-coal/74">{item.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[1.75rem] border border-black/10 bg-white p-7 sm:p-10">
            <p className="text-xs tracking-[0.04em] text-ember">Next Step</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-[0.98] text-coal sm:text-5xl">
              Need a producer who can keep story ambition and practical execution aligned?
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-coal transition hover:bg-ember hover:text-porcelain"
              >
                Contact Emily
              </Link>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-coal/25 px-6 py-3 text-sm font-semibold text-coal transition hover:bg-coal hover:text-porcelain"
              >
                Resume / Reel Placeholder
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
