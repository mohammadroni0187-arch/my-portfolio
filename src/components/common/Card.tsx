"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "cn";

/**
 * The glass card used across the site. A pointer-follow highlight is driven
 * by the `--x` / `--y` custom properties consumed in `globals.css`.
 */
export function Card({ className, onPointerMove, ...props }: ComponentProps<"article">) {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    onPointerMove?.(event);
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--y", `${event.clientY - rect.top}px`);
  }

  return (
    <article
      className={cn("card p-6 sm:p-7", className)}
      onPointerMove={handlePointerMove}
      {...props}
    />
  );
}
