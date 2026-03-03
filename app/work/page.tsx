import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { featuredFilmContributions, pilotSeries, videoProjects } from "@/data/site-content";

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
        subtitle="A complete portfolio blueprint with placeholder visuals and links, ready to swap for final production assets."
        image="https://picsum.photos/seed/work-banner-emily/2200/1200"
      />

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Film Contributions"
            title="Narrative and documentary support built around story integrity."
            subtitle="Project highlights from your current site, expanded with role clarity and production impact."
            light
          />
        </Reveal>
        <div className="mt-10 grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredFilmContributions.map((project, index) => (
            <Reveal key={project.title} delay={80 * (index + 1)}>
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white">
                <Image
                  src={project.image}
                  alt={`${project.title} placeholder artwork`}
                  width={900}
                  height={1200}
                  className="h-80 w-full object-cover"
                />
                <div className="flex flex-1 flex-col space-y-3 p-6">
                  <p className="text-xs tracking-[0.04em] text-ember">{project.role}</p>
                  <h3 className="font-serif text-3xl leading-[0.95] text-coal">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-coal/75">{project.description}</p>
                  <p className="mt-auto text-sm leading-relaxed text-fog">{project.impact}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-mist/70 py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Pilot Series"
              title="Drop Dead"
              subtitle="Trailer and pilot episode work with end-to-end producing structure."
              light
            />
          </Reveal>
          <div className="mt-8 grid auto-rows-fr gap-5 lg:grid-cols-2">
            {pilotSeries.map((item, index) => (
              <Reveal key={item.title} delay={100 * (index + 1)}>
                <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white">
                  <Image
                    src={item.image}
                    alt={`${item.title} placeholder frame`}
                    width={1200}
                    height={700}
                    className="h-64 w-full object-cover"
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
                      View Placeholder Link
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Video Archive"
            title="Digital and event work."
            subtitle="Every card uses placeholder media and links so you can update final outputs quickly."
            light
          />
        </Reveal>
        <div className="mt-8 grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
          {videoProjects.map((video, index) => (
            <Reveal key={video.title} delay={70 * (index + 1)}>
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white">
                <Image
                  src={video.thumb}
                  alt={`${video.title} placeholder thumbnail`}
                  width={1200}
                  height={675}
                  className="aspect-video w-full object-cover"
                />
                <div className="flex flex-1 flex-col space-y-3 p-6">
                  <h3 className="font-serif text-2xl text-coal">{video.title}</h3>
                  <p className="text-sm leading-relaxed text-coal/74">{video.description}</p>
                  <a
                    href={video.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex rounded-full border border-coal/25 px-4 py-2 text-xs font-semibold tracking-[0.08em] text-coal transition hover:bg-coal hover:text-porcelain"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
