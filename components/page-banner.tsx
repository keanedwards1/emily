import Image from "next/image";

type PageBannerProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  sceneNumber?: string;
  imagePosition?: string;
};

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  image,
  sceneNumber = "001",
  imagePosition = "center",
}: PageBannerProps) {
  return (
    <section className="relative isolate overflow-hidden pt-14">
      {/* Background image */}
      <Image
        src={image}
        alt={`${title} cinematic backdrop`}
        width={2200}
        height={1200}
        className="absolute inset-0 -z-20 h-full w-full object-cover neo-media-high animate-slowZoom"
        style={{ objectPosition: imagePosition }}
        priority
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-void/55 via-void/78 to-void" />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(7,6,10,0.88) 100%)",
        }}
      />

      {/* Letterbox bars */}
      <div className="absolute inset-x-0 top-14 h-[5vh] bg-void z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-film/30 to-transparent z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-16 pt-[calc(5vh+3rem)] sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">

        {/* Scene strip */}
        <div className="flex items-center gap-3 mb-8">
          <span className="sprocket" />
          <span className="sprocket" />
          <span className="scene-label">Scene {sceneNumber}</span>
          <div className="h-px w-12 bg-film/25" />
          <span className="scene-label text-fog/50">{eyebrow}</span>
          <div className="flex-1 h-px bg-film/10 max-w-xs" />
        </div>

        {/* Title */}
        <h1 className="max-w-4xl font-serif text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.92] tracking-[-0.01em] text-chalk mb-6">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-base leading-relaxed text-silver/60 sm:text-lg">
          {subtitle}
        </p>

        {/* Bottom metadata strip */}
        <div className="mt-10 flex items-center gap-4">
          <div className="h-px flex-1 max-w-[80px] bg-film/20" />
          <span className="film-meta text-fog/40">24FPS · 2.39:1 · BROADCAST-READY</span>
        </div>
      </div>
    </section>
  );
}
