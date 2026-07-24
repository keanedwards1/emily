import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";
import {
  aboutHighlights,
  bioParagraphs,
  capabilities,
  companiesWorkedWith,
  currentFocus,
  futureGoals,
  skills,
  timeline,
} from "@/data/site-content";
import { toYouTubeEmbedUrl } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Emily Murotake: producer profile, working philosophy, and career timeline across film, TV, and digital storytelling.",
};

const betweenTheLinesStillPaths = [
  "/images/between-the-lines-behind-the-scenes/between-the-lines-1.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-2.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-3.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-4.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-5.png",
  "/images/between-the-lines-behind-the-scenes/between-the-lines-6.png",
];

export default function AboutPage() {
  const betweenTheLinesEmbed = toYouTubeEmbedUrl(
    "https://youtu.be/F1h62GYEN2w?si=m9C6jBN513RzPG3-",
  );

  return (
    <main>
      <PageBanner
        eyebrow="About"
        title="Television production graduate, now at Industrial Light & Magic."
        subtitle="Detail-obsessed, endlessly organized, and never without a sense of humor — Emily writes, directs, and produces across film, TV, and digital."
        image="https://picsum.photos/seed/about-emily-banner/2000/1200"
        sceneNumber="001"
      />

      {/* ── BIO ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8">

          <Reveal>
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 001 — Bio</span>
                <div className="h-px w-10 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-2" />

              <h2 className="font-serif leading-[0.93] text-chalk"
                style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)" }}>
                Hi, I&apos;m Emily Murotake
              </h2>

              <div className="space-y-4">
                {bioParagraphs.map((segments, i) => (
                  <p key={i} className="text-base leading-relaxed text-silver/58 sm:text-lg">
                    {segments.map((seg, j) => {
                      if (seg.bold && seg.italic) {
                        return (
                          <em key={j} className="font-semibold italic text-chalk/85">
                            {seg.text}
                          </em>
                        );
                      }
                      if (seg.bold) {
                        return (
                          <strong key={j} className="font-semibold text-chalk/85">
                            {seg.text}
                          </strong>
                        );
                      }
                      return <span key={j}>{seg.text}</span>;
                    })}
                  </p>
                ))}
              </div>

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
            <div className="relative film-card film-corners p-3 lg:sticky lg:top-24">
              <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent mb-3" />
              <Image
                src="/images/emily-headshot.jpg"
                alt="Emily Murotake portrait"
                width={1200}
                height={1500}
                className="w-full object-cover object-top"
                style={{ height: "clamp(380px, 55vh, 600px)" }}
              />
              <div className="mt-3 flex items-center gap-3">
                <span className="sprocket" />
                <span className="film-meta text-fog/35">Emily Murotake — Film &amp; TV Producer</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SKILLS / FOCUS / GOALS ──────────────────────── */}
      <section className="py-20 sm:py-24 border-y border-film/10 bg-mist/40">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="sprocket" />
              <span className="sprocket" />
              <span className="scene-label">Scene 002 — Skills &amp; Focus</span>
              <div className="flex-1 h-px bg-film/12" />
            </div>
            <div className="h-px w-12 bg-film/50 mb-10" />
          </Reveal>

          {/* What I Can Lead */}
          <Reveal>
            <div className="mb-10">
              <p className="scene-label text-film/80 mb-5">What I Can Lead</p>
              <div className="flex flex-wrap gap-3">
                {capabilities.leads.map((item) => (
                  <span
                    key={item}
                    className="border border-film/40 bg-film/5 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-chalk/90 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-film hover:text-void"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-silver/55">
                {capabilities.note}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Skills */}
            <Reveal delay={80}>
              <div className="group film-card film-corners p-6 relative h-full transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-film/40">
                <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0 transition-opacity duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 opacity-70" />
                <p className="scene-label text-film/80 mb-4 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-film">Skills</p>
                <ul className="space-y-3">
                  {skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-3">
                      <span className="mt-[0.4em] h-[6px] w-[6px] flex-shrink-0 rounded-full bg-film/80 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-film" />
                      <span className="text-[0.95rem] font-medium leading-relaxed text-silver/90 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-chalk">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Current Focus */}
            <Reveal delay={160}>
              <div className="group film-card film-corners p-6 relative h-full transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-film/40">
                <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0 transition-opacity duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 opacity-70" />
                <p className="scene-label text-film/80 mb-4 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-film">Current Focus</p>
                <p className="text-[0.95rem] leading-relaxed text-silver/85 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-chalk">{currentFocus}</p>
              </div>
            </Reveal>

            {/* Future Goals */}
            <Reveal delay={240}>
              <div className="group film-card film-corners p-6 relative h-full transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-film/40">
                <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0 transition-opacity duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 opacity-70" />
                <p className="scene-label text-film/80 mb-4 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-film">Future Goals</p>
                <p className="text-[0.95rem] leading-relaxed text-silver/85 transition-colors duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-chalk">{futureGoals}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── COMPANIES ───────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="sprocket" />
              <span className="sprocket" />
              <span className="scene-label">Scene 003 — Companies</span>
              <div className="flex-1 h-px bg-film/12" />
            </div>
            <div className="h-px w-12 bg-film/50 mb-5" />
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-chalk mb-10 leading-[0.95]">
              Companies I&apos;ve Collaborated With
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {companiesWorkedWith.map((company, index) => (
              <Reveal key={company.name} delay={60 * (index + 1)}>
                <div className="film-card p-5 h-full flex flex-col items-center gap-3 text-center">
                  <div className="relative h-24 w-full">
                    <Image
                      src={company.logo}
                      alt={company.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p className="text-sm font-medium leading-snug text-silver/80">
                    {company.name}
                  </p>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-film/70">
                    {company.role || " "}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── BETWEEN THE LINES ───────────────────────────── */}
      <section className="py-20 sm:py-24 border-y border-film/10 bg-char/25">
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
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="p-5" />
              </article>
            </Reveal>

            <Reveal delay={160}>
              <div className="film-card p-5 sm:p-6 space-y-4">
                <p className="text-sm leading-relaxed text-silver/55">
                  These images capture the creative journey of bringing Between the Lines to
                  life. As the director, I worked closely with my crew and cast to craft each
                  scene, from reviewing shots on set to guiding pivotal moments with our
                  talented actors.
                </p>
                <p className="text-sm leading-relaxed text-silver/55">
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
                <article className="film-card overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden bg-void/80">
                    <Image
                      src={imagePath}
                      alt={`Between The Lines behind the scenes ${index + 1}`}
                      width={1200}
                      height={900}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ────────────────────────────────────── */}
      <section className="py-20 sm:py-24 border-y border-film/10 bg-mist/40">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="sprocket" />
              <span className="sprocket" />
              <span className="scene-label">Scene 005 — Career Timeline</span>
              <div className="flex-1 h-px bg-film/12" />
            </div>
            <div className="h-px w-12 bg-film/50 mb-8" />
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] text-chalk mb-10 leading-[0.95]">
              Career Timeline
            </h2>
          </Reveal>

          <div className="relative">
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
