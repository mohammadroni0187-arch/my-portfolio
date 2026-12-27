import type { ReactNode } from "react";
import { cn } from "cn";

type SectionProps = {
  id?: string;
  /** Accessible name announced for the section by screen readers. */
  label: string;
  children: ReactNode;
  className?: string;
  /** Overrides for the inner max-width container. */
  innerClassName?: string;
};

export function Section({ id, label, children, className, innerClassName }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn("relative flex-1 px-5 py-12 sm:px-8 sm:py-16", className)}
    >
      <div className={cn("mx-auto w-full max-w-[1140px]", innerClassName)}>{children}</div>
    </section>
  );
}
