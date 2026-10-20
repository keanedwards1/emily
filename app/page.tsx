import { pageMetadata, SITE_TITLE, SITE_DESCRIPTION, SITE_URL } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import {
  cinematicStats,
  featuredFilmContributions,
  ilmCredits,
  pilotSeries,
  videoProjects,
} from "@/data/site-content";
import { toYouTubeEmbedUrl } from "@/lib/youtube";

export const metadata = pageMetadata(
  SITE_TITLE,
  SITE_DESCRIPTION,
  "/",
);

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Emily Murotake",
      url: SITE_URL,
      image: `${SITE_URL}/images/emily-headshot-6.jpeg`,
      jobTitle: ["Director", "Actor", "Writer", "Producer", "Editor"],
      description: SITE_DESCRIPTION,
      sameAs: ["https://www.instagram.com/emilymurotake/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Emily Murotake",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

const betweenTheLinesStillPaths = [
  "/images/between-the-lines-behind-the-scenes/between-the-lines-1.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-2.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-3.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-4.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-5.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-6.png",
];

export default function Home() {
  const betweenTheLinesEmbed = toYouTubeEmbedUrl(
    "https://youtu.be/F1h62GYEN2w?si=m9C6jBN513RzPG3-",
  );

  return (
    <main>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden" style={{ minHeight: "100svh" }}>
        {/* Video background */}
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50 animate-slowZoom neo-media-high"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/acting-pixabay-theatre.jpg"
        >
          <source
            src="/71122-537102350_tiny.mp4"
            media="(min-width: 768px) and (prefers-reduced-motion: no-preference)"
            type="video/mp4"
          />
        </video>

        {/* Layered gradients */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-void/20 via-void/45 to-void" />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 28%, rgba(7,6,10,0.62) 100%)",
          }}
        />

        {/* Letterbox bars */}
        <div className="absolute inset-x-0 top-0 h-14 bg-void z-20 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[7vh] bg-void z-20 pointer-events-none" />

        {/* Center content */}
        <div
          className="relative z-10 flex flex-col items-center justify-center text-center px-4"
          style={{ minHeight: "100svh", paddingTop: "14vh", paddingBottom: "10vh" }}
        >
          {/* Scene strip */}
          <div
            className="flex items-center gap-3 mb-10 opacity-0 animate-rise"
            style={{ animationDelay: "80ms" }}
          >
            <span className="sprocket" />
            <span className="sprocket" />
            <span className="sprocket" />
            <div className="h-px w-8 bg-film/30" />
            <span className="scene-label">Scene 001 — Take 01 — Reel A</span>
            <div className="h-px w-8 bg-film/30" />
            <span className="sprocket" />
            <span className="sprocket" />
            <span className="sprocket" />
          </div>

          {/* Eyebrow */}
          <p
            className="scene-label mb-5 text-fog/60 opacity-0 animate-rise"
            style={{ animationDelay: "160ms" }}
          >
            Film &middot; TV &middot; Digital Producer
          </p>

          {/* Main title */}
          <h1
            className="opacity-0 animate-rise"
            style={{ animationDelay: "260ms" }}
          >
            <span className="block font-serif leading-none tracking-[0.22em] text-chalk/65"
              style={{ fontSize: "clamp(1.8rem, 5vw, 4.5rem)" }}>
              EMILY
            </span>
            <span
              className="block font-serif leading-[0.82] text-chalk"
              style={{ fontSize: "clamp(4rem, 13vw, 11.5rem)", letterSpacing: "-0.01em" }}
            >
              MUROTAKE
            </span>
          </h1>

          {/* Decorative rule */}
          <div
            className="my-8 flex items-center gap-3 w-full max-w-xs opacity-0 animate-rise"
            style={{ animationDelay: "360ms" }}
          >
            <span className="sprocket" />
            <div className="flex-1 h-px bg-film/35" />
            <span className="film-meta text-fog/50">EST. 2022</span>
            <div className="flex-1 h-px bg-film/35" />
            <span className="sprocket" />
          </div>

          {/* Tagline */}
          <p
            className="max-w-md text-base text-silver/55 leading-relaxed sm:text-lg opacity-0 animate-rise"
            style={{ animationDelay: "440ms" }}
          >
            Director, Actor, Writer, Producer & Editor
          </p>

          {/* CTAs */}
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-4 opacity-0 animate-rise"
            style={{ animationDelay: "540ms" }}
          >
            <Link
              href="/work"
              className="border border-film/60 bg-film/10 px-8 py-3 font-mono text-[0.62rem] tracking-[0.22em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200"
            >
              Explore Work
            </Link>
            <Link
              href="/contact"
              className="border border-silver/15 px-8 py-3 font-mono text-[0.62rem] tracking-[0.22em] uppercase text-silver/60 hover:border-silver/40 hover:text-silver transition-all duration-200"
            >
              Get in Touch
            </Link>
          </div>

          {/* Bottom technical strip */}
          <div
            className="absolute bottom-[8vh] left-4 right-4 flex items-center justify-center gap-4 opacity-0 animate-rise"
            style={{ animationDelay: "640ms" }}
          >
            <span className="film-meta text-fog/30">Roll Sound</span>
            <span className="h-[3px] w-[3px] rounded-full bg-film/40" />
            <span className="film-meta text-fog/30">Speed</span>
            <span className="h-[3px] w-[3px] rounded-full bg-film/40" />
            <span className="film-meta text-fog/30">Action</span>
            <div className="h-px w-12 bg-film/15 hidden sm:block" />
            <span className="film-meta text-fog/20 hidden sm:block">24FPS · 2.39:1</span>
          </div>
        </div>
      </section>

      {false && (
        <section className="py-20 sm:py-24 border-y border-film/10 bg-char/30">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="flex items-center gap-4 mb-12">
              <span className="sprocket" />
              <span className="sprocket" />
              <span className="scene-label">Production Record</span>
              <div className="flex-1 h-px bg-film/12" />
            </div>

            {/* Dot-leader stats */}
            <div className="space-y-8">
              {cinematicStats.map((item, index) => (
                <Reveal key={item.label} delay={80 * (index + 1)}>
                  <div className="flex items-baseline gap-3">
                    <p className="film-meta text-fog/50 flex-shrink-0 min-w-0 w-auto">
                      {item.label}
                    </p>
                    <div
                      className="flex-1 mb-[0.2em]"
                      style={{
                        borderBottom: "1px dotted rgba(196, 145, 42, 0.14)",
                        minWidth: "2rem",
                      }}
                    />
                    <p
                      className="font-serif text-chalk leading-none flex-shrink-0 tabular-nums"
                      style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
                    >
                      {item.value}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ILM CREDITS ─────────────────────────────────── */}
      <section className="py-20 sm:py-24 border-y border-film/10 bg-mist/25">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 002 —&nbsp;</span>
                <span className="scene-label text-fog/55">ILM Credits</span>
                <div className="h-px w-16 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-4">
                Industrial Light &amp; Magic
              </h2>
              <p className="text-base text-silver/55 leading-relaxed sm:text-lg">
                Production assistant on major studio releases at ILM.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {ilmCredits.map((credit, index) => (
              <Reveal key={credit.title} delay={80 * (index + 1)}>
                <article className="group film-card film-corners overflow-hidden flex flex-col">
                  <div className="h-px bg-gradient-to-r from-transparent via-film/65 to-transparent" />
                  <div className="relative overflow-hidden aspect-[2/3] bg-void/80">
                    {credit.image ? (
                      <Image src={credit.image} alt={`${credit.title} poster`} fill className="card-img-reveal object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-mist/40 via-void to-char/80 p-6 text-center">
                        <span className="font-serif text-3xl leading-tight text-chalk">{credit.title}</span>
                      </div>
                    )}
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

      {/* ── FILM CONTRIBUTIONS ────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 003 —&nbsp;</span>
                <span className="scene-label text-fog/55">Film Contributions</span>
                <div className="h-px w-16 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-5">
                Featured Projects
              </h2>
              <p className="text-base text-silver/70 leading-relaxed max-w-2xl sm:text-lg">
                Film and documentary projects — producing, editing, research, and casting.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredFilmContributions.map((project, index) => (
              <Reveal key={project.title} delay={90 * (index + 1)}>
                <article className="group relative film-card film-corners flex flex-col overflow-hidden">
                  {/* Amber top line */}
                  <div className="h-px bg-gradient-to-r from-transparent via-film/65 to-transparent" />

                  {/* Scene + print labels */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-1">
                    <span className="scene-label">
                      Scene {String(index + 1).padStart(3, "0")}
                    </span>
                    <span className="film-stamp">
                      Print {String(index + 1).padStart(3, "0")}
                    </span>
                  </div>

                  {/* Image */}
                  <div className="relative overflow-hidden mx-3">
                    <Image
                      src={project.image}
                      alt={`${project.title} production still`}
                      width={900}
                      height={1200}
                      className="card-img-reveal aspect-[2/3] w-full object-contain bg-void/65 p-2"
                    />
                    {/* Director's Cut badge on hover */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                      <span className="film-stamp bg-void/80">Director&apos;s Cut</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <p className="scene-label text-fog/55">{project.role}</p>
                    <h3 className="font-serif text-[2rem] leading-[0.94] text-chalk">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-silver/55 flex-1">
                      {project.description}
                    </p>
                    <div className="border-l-2 border-film/45 pl-3 text-sm leading-relaxed text-fog/70 mt-1">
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
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">

            {/* Left: heading — sticky so it pins while the cards scroll past */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="sprocket" />
                    <span className="sprocket" />
                    <span className="scene-label">Scene 003 —&nbsp;</span>
                    <span className="scene-label text-fog/55">Pilot Series</span>
                  </div>
                  <div className="h-px w-12 bg-film/50 mb-5" />
                  <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-5">
                    Drop Dead
                  </h2>
                  <p className="text-base text-silver/70 leading-relaxed sm:text-lg">
                    A dark comedy pilot Emily produced — from the trailer through the full pilot episode.
                  </p>

                  {/* Series data */}
                  <div className="mt-8 space-y-3 border-t border-film/10 pt-6">
                    {[
                      { label: "Format", value: "Drama / Dark Comedy" },
                      { label: "Phase", value: "Development + Production" },
                      { label: "Role", value: "Producer" },
                    ].map((row) => (
                      <div key={row.label} className="flex items-baseline gap-3">
                        <span className="film-meta text-fog/45 flex-shrink-0">{row.label}</span>
                        <div className="flex-1 h-px border-b border-dotted border-film/12" style={{ marginBottom: "0.15em" }} />
                        <span className="font-mono text-[0.62rem] tracking-[0.1em] text-silver/60 flex-shrink-0">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: cards */}
            <div className="space-y-5">
              {pilotSeries.map((item, index) => {
                const embedUrl = toYouTubeEmbedUrl(item.link);

                return (
                  <Reveal key={item.title} delay={120 * (index + 1)}>
                    <article className="group film-card overflow-hidden">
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
                      <div className="p-5 space-y-2">
                        <p className="scene-label text-fog/55">{item.phase}</p>
                        <h3 className="font-serif text-3xl text-chalk leading-tight">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-silver/55">{item.description}</p>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block mt-2 border border-film/35 px-4 py-2 font-mono text-[0.58rem] tracking-[0.18em] uppercase text-film/80 hover:bg-film hover:text-void transition-all duration-200"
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
        </div>
      </section>

      {/* ── BETWEEN THE LINES ─────────────────────────────── */}
      <section className="py-20 sm:py-24 border-b border-film/10 bg-char/25">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-5xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 004 —&nbsp;</span>
                <span className="scene-label text-fog/55">Between The Lines</span>
                <div className="h-px w-16 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.95] text-chalk mb-4">
                Between The Lines: Short Film
              </h2>
              <p className="text-base text-silver/55 leading-relaxed sm:text-lg max-w-4xl">
                &quot;Between the Lines&quot; is a metafictional script where Owen, a seemingly
                perfect protagonist in an idyllic small town, begins to notice bizarre
                inconsistencies in his reality, leading him to suspect his life is being
                controlled. As the story unfolds, he discovers he&apos;s a character in a novel
                being written by an overwhelmed author, and together they confront themes of
                free will, control, and self-identity.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <Reveal delay={90}>
              <article className="film-card overflow-hidden">
                <div className="h-px bg-gradient-to-r from-transparent via-film/65 to-transparent" />
                <div className="relative overflow-hidden aspect-video bg-void/80">
                  {betweenTheLinesEmbed ? (
                    <iframe
                      src={betweenTheLinesEmbed}
                      title="Between The Lines short film"
                      className="h-full w-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <Image
                      src={betweenTheLinesStillPaths[0]}
                      alt="Between The Lines production still"
                      width={1200}
                      height={675}
                      className="card-img-reveal h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="p-5">
                </div>
              </article>
            </Reveal>

            <Reveal delay={160}>
              <div className="film-card p-5 sm:p-6 space-y-4">
                <p className="text-base leading-relaxed text-silver/75 sm:text-lg">
                  These images capture the creative journey of bringing Between the Lines to
                  life. As the director, I worked closely with my crew and cast to craft each
                  scene, from reviewing shots on set to guiding pivotal moments with our
                  talented actors.
                </p>
                <p className="text-base leading-relaxed text-silver/75 sm:text-lg">
                  As the creator, writer, and director of Between the Lines, I oversaw the
                  project from concept to completion, collaborating with a dedicated crew to
                  bring the story to life. We successfully raised funds to cover permits,
                  equipment, and other essentials. The result was a rewarding showcase at a
                  local film festival and a live broadcast on Marin Television.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {betweenTheLinesStillPaths.map((imagePath, index) => (
              <Reveal key={imagePath} delay={60 * (index + 1)}>
                <article className="group film-card overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden bg-void/80">
                    <Image
                      src={imagePath}
                      alt={`Between The Lines behind the scenes ${index + 1}`}
                      width={1200}
                      height={900}
                      className="bts-img-reveal h-full w-full object-cover"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO PROJECTS ────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 005 —&nbsp;</span>
                <span className="scene-label text-fog/55">Video Projects</span>
                <div className="h-px w-16 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk mb-5">
                Edits, events, and digital storytelling
              </h2>
{/*               <p className="text-base text-silver/70 leading-relaxed max-w-2xl sm:text-lg">
                Live shows, weddings, recruitment reels, and event recaps — shot, cut, and delivered.
              </p> */}
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {videoProjects.map((video, index) => {
              const embedUrl = toYouTubeEmbedUrl(video.youtube);

              return (
                <Reveal key={video.title} delay={90 * (index + 1)}>
                  <article className="group film-card overflow-hidden flex flex-col">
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
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <h3 className="font-serif text-xl text-chalk leading-tight">{video.title}</h3>
                      <p className="text-sm leading-relaxed text-silver/50 flex-1">{video.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={260}>
            <div className="mt-10">
              <Link
                href="/work"
                className="border border-film/25 px-8 py-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-fog/60 hover:border-film/55 hover:text-film transition-all duration-200 inline-block"
              >
                View Full Work Archive →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </main>
  );
}
