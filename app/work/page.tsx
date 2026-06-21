import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";
import { featuredFilmContributions, ilmCredits, pilotSeries, videoProjects } from "@/data/site-content";
import { toYouTubeEmbedUrl } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work from Emily Murotake across film contributions, pilot production, and video projects.",
};

export default function WorkPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Work"
        title="Selected film, pilot, and video projects."
        subtitle="A complete portfolio spanning narrative film, live production, and digital storytelling — built with cinematic standards."
        image="https://picsum.photos/seed/work-banner-emily/2200/1200"
        sceneNumber="001"
      />

      {/* ── FILM CONTRIBUTIONS ──────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 001 —&nbsp;</span>
                <span className="scene-label text-fog/55">Film Contributions</span>
                <div className="h-px w-12 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                Narrative and documentary support<br />built around story integrity.
              </h2>
            </div>
          </Reveal>

          <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredFilmContributions.map((project, index) => (
              <Reveal key={project.title} delay={80 * (index + 1)}>
                <article className="group relative film-card film-corners flex flex-col overflow-hidden h-full">
                  <div className="h-px bg-gradient-to-r from-transparent via-film/65 to-transparent" />
                  <div className="flex items-center justify-between px-4 pt-3 pb-1">
                    <span className="scene-label">Scene {String(index + 1).padStart(3, "0")}</span>
                    <span className="film-stamp">Print {String(index + 1).padStart(3, "0")}</span>
                  </div>
                  <div className="relative overflow-hidden mx-3">
                    <Image
                      src={project.image}
                      alt={`${project.title} production still`}
                      width={900}
                      height={1200}
                      className="card-img-reveal aspect-[2/3] w-full object-contain bg-void/65 p-2"
                    />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="film-stamp bg-void/80">Director&apos;s Cut</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <p className="scene-label text-fog/55">{project.role}</p>
                    <h3 className="font-serif text-[1.9rem] leading-[0.94] text-chalk">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-silver/55 flex-1">{project.description}</p>
                    <div className="border-l-2 border-film/45 pl-3 text-sm leading-relaxed text-fog/65 mt-1">
                      {project.impact}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILOT SERIES ──────────────────────────────────── */}
      <section className="py-20 sm:py-24 border-y border-film/10 bg-mist/40">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 002 —&nbsp;</span>
                <span className="scene-label text-fog/55">Pilot Series</span>
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                Drop Dead
              </h2>
              <p className="text-base text-silver/55 leading-relaxed sm:text-lg">
                Trailer and pilot episode work with end-to-end producing structure.
              </p>
            </div>
          </Reveal>

          <div className="grid auto-rows-fr gap-5 lg:grid-cols-2">
            {pilotSeries.map((item, index) => {
              const embedUrl = toYouTubeEmbedUrl(item.link);

              return (
                <Reveal key={item.title} delay={100 * (index + 1)}>
                  <article className="group film-card film-corners overflow-hidden flex flex-col h-full">
                    <div className="h-px bg-gradient-to-r from-transparent via-film/65 to-transparent" />
                    <div className="relative overflow-hidden aspect-video bg-void/80">
                      {embedUrl ? (
                        <iframe
                          src={embedUrl}
                          title={`${item.title} video`}
                          className="h-full w-full"
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      ) : (
                        <Image
                          src={item.image}
                          alt={`${item.title} production still`}
                          width={1200}
                          height={700}
                          className="card-img-reveal h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <p className="scene-label text-fog/55">{item.phase}</p>
                      <h3 className="font-serif text-3xl text-chalk leading-tight">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-silver/55 flex-1">{item.description}</p>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block mt-1 border border-film/35 px-4 py-2 font-mono text-[0.58rem] tracking-[0.18em] uppercase text-film/80 hover:bg-film hover:text-void transition-all duration-200 self-start"
                      >
                        {item.title.toLowerCase().includes("trailer") ? "Watch Trailer ↗" : "Watch Pilot Episode ↗"}
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ILM CREDITS ───────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 003 —&nbsp;</span>
                <span className="scene-label text-fog/55">ILM Credits</span>
                <div className="h-px w-12 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                Industrial Light &amp; Magic
              </h2>
              <p className="text-base text-silver/55 leading-relaxed sm:text-lg">
                Production assistant credits on major studio releases at ILM.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ilmCredits.map((credit, index) => (
              <Reveal key={credit.title} delay={80 * (index + 1)}>
                <article className="group film-card film-corners overflow-hidden flex flex-col">
                  <div className="h-px bg-gradient-to-r from-transparent via-film/65 to-transparent" />
                  <div className="relative overflow-hidden aspect-[2/3] bg-void/80">
                    <Image
                      src={credit.image}
                      alt={`${credit.title} poster`}
                      fill
                      className="card-img-reveal object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="scene-label text-fog/55">{credit.role}</p>
                    <h3 className="font-serif text-xl text-chalk leading-tight">{credit.title}</h3>
                    <p className="film-meta text-fog/40">{credit.studio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO ARCHIVE ─────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 004 —&nbsp;</span>
                <span className="scene-label text-fog/55">Video Archive</span>
                <div className="h-px w-12 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                Digital and event work.
              </h2>
            </div>
          </Reveal>

          <div className="grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
            {videoProjects.map((video, index) => {
              const embedUrl = toYouTubeEmbedUrl(video.youtube);

              return (
                <Reveal key={video.title} delay={70 * (index + 1)}>
                  <article className="group film-card overflow-hidden flex flex-col h-full">
                    <div className="h-px bg-gradient-to-r from-transparent via-film/65 to-transparent" />
                    <div className="relative overflow-hidden aspect-video bg-void/80">
                      {embedUrl ? (
                        <iframe
                          src={embedUrl}
                          title={`${video.title} video`}
                          className="h-full w-full"
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      ) : (
                        <Image
                          src={video.thumb}
                          alt={`${video.title} thumbnail`}
                          width={1200}
                          height={675}
                          className="card-img-reveal h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <h3 className="font-serif text-xl text-chalk leading-tight">{video.title}</h3>
                      <p className="text-sm leading-relaxed text-silver/52 flex-1">{video.description}</p>
                      <a
                        href={video.youtube}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block mt-2 border border-film/25 px-4 py-2 font-mono text-[0.58rem] tracking-[0.16em] uppercase text-fog/60 hover:border-film/55 hover:text-film transition-all duration-200 self-start"
                      >
                        Watch on YouTube ↗
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
