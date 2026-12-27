"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Close the mobile menu when the viewport grows to desktop size.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-4">
      <ScrollProgress />

      <nav
        aria-label="Main"
        className="nav-shell mx-auto flex h-[60px] w-full max-w-[1140px] items-center gap-2 px-3 sm:px-4"
      >
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-1 font-heading text-base font-extrabold tracking-tight text-ink sm:text-lg"
        >
          <span className="text-brand-cyan">&lt;/&gt;</span>
          {site.name}
        </Link>

        {/* Desktop navigation */}
        <ul className="mx-auto hidden items-center gap-0.5 min-[900px]:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  className="nav-link"
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2 min-[900px]:ml-0">
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="icon-btn menu-toggle"
          >
            {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="nav-shell absolute top-[70px] right-3 left-3 mx-auto max-w-[1140px] px-4 py-4 min-[900px]:hidden"
        style={{ background: "color-mix(in srgb, var(--bg) 94%, transparent)" }}
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  className="mobile-link"
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
