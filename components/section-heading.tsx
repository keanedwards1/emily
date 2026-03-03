type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  const eyebrowTone = light ? "text-ember/85" : "text-ember/90";
  const subtitleTone = light ? "text-coal/72" : "text-coal/68";

  return (
    <div className="max-w-4xl">
      <p className={`mb-3 text-xs font-semibold tracking-[0.06em] ${eyebrowTone}`}>
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl leading-[1.02] text-coal sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-5 max-w-3xl text-base leading-relaxed sm:text-lg ${subtitleTone}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
