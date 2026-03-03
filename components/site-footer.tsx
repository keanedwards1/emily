import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-[#eceef2] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 text-sm text-coal/70 md:flex-row md:items-center md:justify-between">
        <p className="text-xs tracking-[0.08em]">Emily Murotake Portfolio Blueprint</p>
        <div className="flex flex-wrap gap-4 text-xs tracking-[0.08em]">
          <Link className="hover:text-ember" href="/work">
            Selected Work
          </Link>
          <Link className="hover:text-ember" href="/services">
            Services
          </Link>
          <Link className="hover:text-ember" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
