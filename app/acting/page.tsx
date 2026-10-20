import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";

export const metadata = pageMetadata(
  "Emily Murotake | Acting Portfolio & Training",
  "Watch Emily Murotake’s screen work and explore her acting credits, scene study, and performance training.",
  "/acting",
);

const bhpScenes = [
  "Booksmart",
  "Girl, Interrupted",
  "500 Days of Summer",
  "Proof (Play)",
  "Rabbit Hole (Play)",
  "Bride Wars",
];

export default function ActingPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Acting"
        title="On-camera performance and scene work."
        subtitle="Screen credits, formal training, and collaborative work across contemporary film and classic stage scenes."
        image="/images/acting-pixabay-theatre.jpg"
        sceneNumber="001"
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="sprocket" />
                <span className="sprocket" />
                <span className="scene-label">Scene 001 —&nbsp;</span>
                <span className="scene-label text-fog/55">Screen Credit</span>
                <div className="h-px w-12 bg-film/12" />
              </div>
              <div className="h-px w-12 bg-film/50 mb-5" />
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-chalk">
                Acting Credits
              </h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <article className="film-card film-corners relative p-6 sm:p-8 mb-12">
              <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0" />
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="scene-label text-film/80 mb-3">Short Film · Released 2025</p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-chalk">Pantoll</h3>
                  <p className="mt-2 text-sm text-silver/60">Directed by Griffin Barry</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="border border-film/30 bg-film/5 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-chalk/80">
                    Producer
                  </span>
                  <span className="border border-film/30 bg-film/5 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-chalk/80">
                    Lead Actor
                  </span>
                </div>
              </div>
              <div className="relative mt-6 aspect-video overflow-hidden bg-void/80">
                <iframe
                  src="https://player.vimeo.com/video/1175998208?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
                  title="Pantoll"
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="mt-6 border-l-2 border-film/45 pl-4">
                <p className="film-meta text-fog/45 mb-2">Logline</p>
                <p className="max-w-3xl text-base leading-relaxed text-silver/75">
                  A descent down the trail leads to an unexpected coming together and prompts a decision.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="sprocket" />
              <span className="sprocket" />
              <span className="scene-label">Scene 002 —&nbsp;</span>
              <span className="scene-label text-fog/55">Training &amp; Scene Study</span>
              <div className="h-px flex-1 bg-film/12" />
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal delay={80}>
              <article className="film-card film-corners h-full p-6 sm:p-7">
                <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent mb-5" />
                <p className="scene-label text-film/80 mb-4">Coursework &amp; Technique</p>
                <div className="space-y-5">
                  <div className="border-t border-film/10 pt-5">
                    <h3 className="font-serif text-xl text-chalk">Beverly Hills Playhouse</h3>
                    <p className="film-meta text-fog/45 mt-1">2023</p>
                    <p className="text-sm leading-relaxed text-silver/65 mt-2">
                      Core training in the Meisner Technique, character analysis, and partner scene work across contemporary film scripts and classic stage plays. Performed multiple scenes to refine technique and stage presence.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-chalk">California State University, Northridge</h3>
                    <p className="film-meta text-fog/45 mt-1">Acting 101</p>
                    <p className="text-sm leading-relaxed text-silver/65 mt-2">
                      Foundational coursework covering improvisation, script breakdown, stage terminology, theater history, and collaborative scene study.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={140}>
              <article className="film-card film-corners h-full p-6 sm:p-7">
                <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent mb-5" />
                <p className="scene-label text-film/80 mb-4">Beverly Hills Playhouse · Scenes</p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {bhpScenes.map((scene) => (
                    <li
                      key={scene}
                      className="border border-film/15 bg-void/40 px-3 py-3 text-sm text-silver/75"
                    >
                      {scene}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="mt-12 border-t border-film/10 pt-8">
              <Link
                href="/work"
                className="inline-block border border-film/30 px-5 py-3 font-mono text-[0.62rem] tracking-[0.16em] uppercase text-film/80 transition-colors hover:bg-film hover:text-void"
              >
                Directing, Writing &amp; Producing →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
