import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Message Sent",
  description: "Your message has been sent to Emily Murotake.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <main>
      <section className="flex items-center justify-center px-4 py-32 sm:py-40" style={{ minHeight: "70vh" }}>
        <Reveal>
          <div className="film-card film-corners relative mx-auto max-w-2xl p-8 text-center sm:p-12">
            <div className="h-px bg-gradient-to-r from-transparent via-film/55 to-transparent absolute top-0 left-0 right-0" />

            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="sprocket" />
              <span className="sprocket" />
              <span className="scene-label">Scene 002 — Wrap</span>
              <span className="sprocket" />
              <span className="sprocket" />
            </div>

            <p className="scene-label text-film/80 mb-4">✓ Message Received</p>

            <h1 className="font-serif text-[clamp(2.4rem,6vw,4rem)] leading-[0.95] text-chalk mb-5">
              That&apos;s a wrap.
            </h1>

            <p className="mx-auto max-w-md text-base leading-relaxed text-silver/65 sm:text-lg mb-10">
              Your message is on its way to Emily. She&apos;ll review the details and
              get back to you within 1–2 business days.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/"
                className="border border-film/60 bg-film/10 px-8 py-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200"
              >
                Back to Home
              </Link>
              <Link
                href="/work"
                className="border border-silver/15 px-8 py-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-silver/60 hover:border-silver/40 hover:text-silver transition-all duration-200"
              >
                View Work
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
