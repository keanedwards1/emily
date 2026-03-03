import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  cinematicStats,
  featuredFilmContributions,
  pilotSeries,
  videoProjects,
} from "@/data/site-content";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Grand-scale producer portfolio homepage featuring a full-screen hero reel and selected film and TV projects.",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Emily Murotake",
  jobTitle: "Film and TV Producer",
  description:
    "Film, TV, and digital producer with strengths in production management, editorial collaboration, and story-first execution.",
  url: "https://emily-murotake-portfolio.vercel.app",
};

export default function Home() {
  return (
    <main>
      <section className="relative isolate min-h-screen overflow-hidden border-b border-black/10">
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-32 animate-slowZoom"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://picsum.photos/seed/emily-cinematic-hero/1920/1080"
        >
          <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/35 via-porcelain/58 to-porcelain/88" />
        <div className="mx-auto flex min-h-screen w-full max-w-7xl items-end px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20">
          <div className="max-w-4xl rounded-[2rem] border border-black/10 bg-white/80 p-6 backdrop-blur-sm sm:p-8 lg:p-10">
            <p
              className="inline-block text-xs font-semibold tracking-[0.04em] text-ember opacity-0 animate-rise"
              style={{ animationDelay: "100ms" }}
            >
              Film and TV Producer
            </p>
            <h1
              className="mt-5 font-serif text-5xl leading-[1.02] text-coal opacity-0 animate-rise sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "220ms" }}
            >
              Grit, story, and execution
              <br />
              in every frame.
            </h1>
            <p
              className="mt-5 max-w-2xl text-base leading-relaxed text-coal/78 opacity-0 animate-rise sm:text-lg"
              style={{ animationDelay: "340ms" }}
            >
              Emily Murotake leads production across narrative projects, pilot development, and
              digital campaigns with a cinematic standard and calm set-day leadership.
            </p>
            <div
              className="mt-7 flex flex-wrap gap-3 opacity-0 animate-rise"
              style={{ animationDelay: "460ms" }}
            >
              <Link
                href="/work"
                className="rounded-full bg-ember px-6 py-3 text-sm font-semibold text-white transition hover:bg-copper"
              >
                Explore Work
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-coal/25 px-6 py-3 text-sm font-semibold text-coal transition hover:bg-coal hover:text-porcelain"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cinematicStats.map((item, index) => (
            <Reveal key={item.label} delay={70 * (index + 1)}>
              <article className="cinematic-border h-full rounded-2xl p-5">
                <p className="text-xs tracking-[0.04em] text-fog">{item.label}</p>
                <p className="mt-3 font-serif text-4xl text-coal">{item.value}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Film Work"
            title="Recent contributions with measurable creative impact."
            subtitle="A curated set of narrative and documentary projects from the current portfolio, reframed in a stronger cinematic presentation."
            light
          />
        </Reveal>
        <div className="mt-10 grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredFilmContributions.map((project, index) => (
            <Reveal key={project.title} delay={90 * (index + 1)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} placeholder poster`}
                    width={900}
                    height={1200}
                    className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col space-y-3 p-6">
                  <p className="text-xs tracking-[0.04em] text-ember">{project.role}</p>
                  <h3 className="font-serif text-3xl leading-[0.95] text-coal">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-coal/75">{project.description}</p>
                  <p className="mt-auto border-l border-copper/40 pl-3 text-sm leading-relaxed text-fog">
                    {project.impact}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-mist/70 py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-start lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Pilot Series"
              title="Drop Dead moved from concept to controlled execution."
              subtitle="Trailer and pilot development with structured scheduling, production oversight, and creative continuity."
              light
            />
          </Reveal>
          <div className="space-y-5">
            {pilotSeries.map((item, index) => (
              <Reveal key={item.title} delay={100 * (index + 1)}>
                <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white">
                  <Image
                    src={item.image}
                    alt={`${item.title} placeholder still`}
                    width={1200}
                    height={700}
                    className="h-52 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col space-y-3 p-6">
                    <p className="text-xs tracking-[0.04em] text-ember">{item.phase}</p>
                    <h3 className="font-serif text-3xl leading-[0.95] text-coal">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-coal/75">{item.description}</p>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex rounded-full border border-copper/60 px-4 py-2 text-xs font-semibold tracking-[0.06em] text-ember transition hover:bg-ember hover:text-white"
                    >
                      Watch Placeholder
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Video Projects"
            title="Broadcast-ready edits, events, and social-ready storytelling."
            subtitle="From recruitment films to live events, each project is produced for clarity, pace, and emotional retention."
            light
          />
        </Reveal>
        <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {videoProjects.slice(0, 3).map((video, index) => (
            <Reveal key={video.title} delay={90 * (index + 1)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white">
                <div className="relative">
                  <Image
                    src={video.thumb}
                    alt={`${video.title} placeholder thumbnail`}
                    width={1200}
                    height={675}
                    className="aspect-video w-full object-cover"
                  />
                  <div className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/5">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-copper/50 bg-porcelain/95 text-xs tracking-[0.06em] text-ember">
                      Play
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col space-y-2 p-5">
                  <h3 className="font-serif text-2xl text-coal">{video.title}</h3>
                  <p className="text-sm leading-relaxed text-coal/74">{video.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={260}>
          <div className="mt-10">
            <Link
              href="/work"
              className="rounded-full border border-coal/25 px-6 py-3 text-sm font-semibold text-coal transition hover:bg-coal hover:text-porcelain"
            >
              View Full Work Archive
            </Link>
          </div>
        </Reveal>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    </main>
  );
}
