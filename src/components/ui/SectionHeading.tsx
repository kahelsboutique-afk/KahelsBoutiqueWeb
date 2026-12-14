import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  const eyebrowColor = tone === "light" ? "text-blush" : "text-kahel";
  const titleColor = tone === "light" ? "text-cream" : "text-espresso";
  const subtitleColor = tone === "light" ? "text-cream/85" : "text-espresso/80";

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses} ${className}`}>
      <Reveal variant="up" delayMs={0}>
        <p
          className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] mb-3 ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      </Reveal>
      <Reveal variant="headline" delayMs={90}>
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.12] tracking-[-0.01em] ${titleColor}`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal variant="up" delayMs={180}>
          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed font-normal ${subtitleColor}`}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
