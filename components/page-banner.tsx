import Image from "next/image";

type PageBannerProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
};

export function PageBanner({ eyebrow, title, subtitle, image }: PageBannerProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-black/10 pt-28">
      <Image
        src={image}
        alt={`${title} cinematic backdrop placeholder`}
        width={2000}
        height={1200}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-porcelain/84 via-porcelain/92 to-porcelain/98" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24">
        <p className="inline-block text-xs font-semibold tracking-[0.06em] text-ember">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.02] text-coal sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-coal/72 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
