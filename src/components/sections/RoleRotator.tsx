"use client";

import { useEffect, useState } from "react";

const words = ["marketplaces", "tuition platforms", "price trackers"];

/** Cycles the three example product types, skipping the timer for reduced motion. */
export function RoleRotator() {
  const [index, setIndex] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let swap: ReturnType<typeof setTimeout> | undefined;
    const id = setInterval(() => {
      setOut(true);
      swap = setTimeout(() => {
        setIndex((current) => (current + 1) % words.length);
        setOut(false);
      }, 300);
    }, 2600);

    return () => {
      clearInterval(id);
      if (swap) clearTimeout(swap);
    };
  }, []);

  return (
    <span
      className={`grad inline-block transition-[opacity,translate] duration-300 ${
        out ? "translate-y-2.5 opacity-0" : ""
      }`}
    >
      {words[index]}
    </span>
  );
}
