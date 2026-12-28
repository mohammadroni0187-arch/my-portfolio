"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms when several elements reveal together. */
  delay?: number;
};

/**
 * Scroll-reveal micro-interaction. Content is visible in the server-rendered
 * HTML, so a slow or blocked JS bundle never leaves sections hidden. Once JS
 * is running, elements that start below the viewport are armed and revealed
 * as they scroll into view.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const rect = element.getBoundingClientRect();

    // Only elements initially below the fold need to wait for a scroll reveal.
    if (rect.top <= viewport * 0.92) return;

    element.classList.add("reveal-armed");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add("reveal-visible");
            element.classList.remove("reveal-armed");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove("reveal-armed");
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn("reveal", className)}
    >
      {children}
    </div>
  );
}
