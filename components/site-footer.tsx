import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-film/10 bg-void px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">

        {/* Top rule */}
        <div className="flex items-center gap-4 mb-8">
          <span className="sprocket" />
          <span className="sprocket" />
          <span className="sprocket" />
          <div className="flex-1 h-px bg-film/15" />
          <span className="scene-label">End Credits</span>
          <div className="flex-1 h-px bg-film/15" />
          <span className="sprocket" />
          <span className="sprocket" />
          <span className="sprocket" />
        </div>

        {/* Credits layout */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-10">

          {/* Studio name */}
          <div>
            <p className="font-serif text-2xl text-chalk tracking-[0.04em] leading-tight mb-2">
              Emily Murotake
            </p>
            <p className="film-meta text-fog/50">Film · TV · Digital Producer</p>
            <p className="film-meta text-fog/40 mt-1">San Francisco Bay Area / Remote</p>
          </div>

          {/* Navigation */}
          <div className="space-y-2">
            <p className="scene-label mb-3 text-fog/50">Navigation</p>
            {[
              { label: "Work", href: "/work" },
              { label: "About", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-fog/55 hover:text-film transition-colors"
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="space-y-2">
            <p className="scene-label mb-3 text-fog/50">Contact</p>
            <a
              href="mailto:hello@emilymurotake.com"
              className="block font-mono text-[0.65rem] tracking-[0.1em] text-fog/55 hover:text-film transition-colors"
            >
              hello@emilymurotake.com
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="block font-mono text-[0.65rem] tracking-[0.1em] text-fog/55 hover:text-film transition-colors"
            >
              @emilymurotake
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-film/8 pt-6">
          <p className="film-meta text-fog/35">
            © MMXXVI Emily Murotake — All Rights Reserved
          </p>
          <p className="film-meta text-fog/25">
            PROD. NO. EM-2022 · EASTMAN COLOR NEGATIVE · 35MM · 2.39:1
          </p>
        </div>
      </div>
    </footer>
  );
}
