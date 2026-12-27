import type { ReactNode } from "react";
import { cn } from "cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  /** Pages use `h1` so every route has a single top-level heading. */
  level?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  level = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  const Heading = level;

  return (
    <div className={cn(centered && "mx-auto max-w-3xl text-center", className)}>
      <p
        className={cn(
          "inline-flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-brand-cyan uppercase",
          centered && "justify-center",
        )}
      >
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-r from-transparent to-brand-cyan"
        />
        {eyebrow}
        {centered ? (
          <span
            aria-hidden="true"
            className="h-px w-8 bg-gradient-to-l from-transparent to-brand-cyan"
          />
        ) : null}
      </p>

      <Heading className="mt-4 font-heading text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink">
        {title}
      </Heading>

      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-8 text-mute sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
