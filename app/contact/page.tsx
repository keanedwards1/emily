import type { Metadata } from "next";
import { IntakeForm } from "@/components/intake-form";
import { PageBanner } from "@/components/page-banner";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Emily Murotake for production support, pilot development, and cinematic video projects.",
};

export default function ContactPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Contact"
        title="Start your next project."
        subtitle="Share scope, timeline, and goals. This form opens a pre-filled email draft, so no backend is required."
        image="https://picsum.photos/seed/contact-banner-emily/2200/1200"
      />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <Reveal>
          <div className="space-y-6 rounded-[1.75rem] border border-black/10 bg-white p-6 sm:p-8">
            <div>
              <p className="text-xs tracking-[0.04em] text-ember">Direct Contact</p>
              <h2 className="mt-3 font-serif text-5xl leading-[0.95] text-coal">Book Emily</h2>
            </div>
            <div className="space-y-3 text-sm text-coal/75">
              <p>
                Email:
                {" "}
                <a className="text-ember hover:text-coal" href="mailto:hello@emilymurotake.com">
                  hello@emilymurotake.com
                </a>
              </p>
              <p>
                Instagram:
                {" "}
                <a
                  className="text-ember hover:text-coal"
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  @placeholder
                </a>
              </p>
              <p>
                Location:
                {" "}
                San Francisco Bay Area / Remote
              </p>
              <p>
                Typical response window:
                {" "}
                1-2 business days
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-mist/60 p-4 text-sm leading-relaxed text-coal/74">
              Best inquiries include project type, production dates, core deliverables, and budget
              range. The clearer the brief, the faster scoping can start.
            </div>
          </div>
        </Reveal>

        <Reveal delay={130}>
          <IntakeForm />
        </Reveal>
      </section>
    </main>
  );
}
