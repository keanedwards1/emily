type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  scene?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  scene,
}: SectionHeadingProps) {
  return (
    <div className="max-w-4xl">
      {/* Scene label row */}
      <div className="flex items-center gap-3 mb-4">
        <span className="sprocket" />
        <span className="sprocket" />
        {scene && (
          <span className="scene-label">Scene {scene} —&nbsp;</span>
        )}
        <span className="scene-label text-fog/55">{eyebrow}</span>
        <div className="flex-1 h-px bg-film/12 max-w-[120px]" />
      </div>

      {/* Amber rule */}
      <div className="h-px w-12 bg-film/50 mb-5" />

      {/* Title */}
      <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.01em] text-chalk">
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-silver/60 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
