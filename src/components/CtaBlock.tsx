import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import { useContent } from "@/lib/contentContext";

export function CtaBlock() {
  const { content } = useContent();
  const { cta } = content;

  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="absolute inset-0 grid-overlay opacity-30" />
      <div className="relative mx-auto max-w-[1400px] px-6 text-center lg:px-12">
        <Reveal>
          <p className="text-eyebrow">{cta.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mx-auto mt-8 max-w-4xl text-display-lg text-balance">
            {cta.titleNormal}{" "}
            {cta.titleItalic && (
              <span className="italic text-gold">{cta.titleItalic}</span>
            )}
          </h2>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-14 flex flex-wrap justify-center gap-4">
            {cta.primaryLabel && (
              <MagneticButton to={cta.primaryTo as any}>{cta.primaryLabel}</MagneticButton>
            )}
            {cta.secondaryLabel && (
              <MagneticButton href={cta.secondaryHref} variant="ghost">{cta.secondaryLabel}</MagneticButton>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
