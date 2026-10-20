import { pageMetadata } from "@/lib/site";
import { IntakeForm } from "@/components/intake-form";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";

export const metadata = pageMetadata(
  "Contact Emily Murotake | Film & Creative Projects",
  "Contact Emily Murotake to discuss film, television, acting, writing, editing, and production collaborations.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Contact"
        title="Get in touch."
        subtitle="Passionate about all things cinema. Reach out to discuss upcoming projects, creative ideas, or film in general."
        image="https://picsum.photos/seed/contact-banner-emily/2200/1200"
        sceneNumber="001"
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-8">

          {/* Left: Direct contact */}
          <Reveal className="order-2 lg:order-1">
            <div className="film-card film-corners contact-form-card relative flex flex-col gap-6 p-6 sm:p-8 h-full">
              <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0" />

              {/* Header */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="sprocket" />
                  <span className="sprocket" />
                  <span className="scene-label">Direct Contact</span>
                </div>
                <div className="h-px w-12 bg-film/50 mb-4" />
                <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[0.95] text-chalk">
                  Reach Emily
                </h2>
              </div>

              {/* Contact lines */}
              <div className="space-y-4">
                {[
                  { label: "Inquiries", value: "Use the form →", href: null },
                  { label: "Instagram", value: "@emilymurotake", href: "https://www.instagram.com/emilymurotake/" },
                  { label: "Location", value: "SF Bay Area", href: null },
                  { label: "Response", value: "1–2 business days", href: null },
                ].map((row) => (
                  <div key={row.label} className="flex items-baseline gap-3">
                    <span className="film-meta text-fog/55 flex-shrink-0">{row.label}</span>
                    <div
                      className="flex-1 mb-[0.18em]"
                      style={{ borderBottom: "1px dotted rgba(196, 145, 42, 0.12)", minWidth: "1rem" }}
                    />
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith("http") ? "_blank" : undefined}
                        rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                        className="font-mono text-[0.62rem] tracking-[0.1em] text-silver/75 hover:text-film transition-colors flex-shrink-0"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="font-mono text-[0.62rem] tracking-[0.1em] text-silver/70 flex-shrink-0">
                        {row.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Note */}
              <div className="mt-auto border border-film/20 bg-char/60 p-4">
                <p className="text-sm leading-relaxed text-silver/65">
                  Interested in collaborating on film, TV, or digital media? Whether you need a director, producer, actor, writer or editor—or just want to pitch an idea—let&apos;s chat.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={130} className="order-1 lg:order-2">
            <IntakeForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
