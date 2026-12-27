import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { SocialLinks } from "@/components/common/SocialLinks";

export async function Footer() {
  // `new Date()` is blocked during prerender under `cacheComponents`; caching
  // the value lets Next.js bake it into the static shell at build time.
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-6 border-t border-line px-5 pt-10 pb-7 sm:px-8">
      <div className="container-wrap">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* Brand */}
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-heading text-2xl font-extrabold tracking-tight text-ink"
            >
              <span className="text-brand-cyan">&lt;/&gt;</span>
              {site.name}
            </Link>

            <p className="mt-3 max-w-md leading-7 text-mute">
              {site.role} building modern, responsive web applications with React, Next.js,
              TypeScript and MongoDB.
            </p>

            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block text-sm font-semibold text-brand-cyan transition-colors hover:text-ink"
            >
              {site.email}
            </a>
          </div>

          {/* Navigation + socials */}
          <div className="grid min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 md:justify-items-end">
            <nav aria-label="Footer">
              <p className="text-xs font-semibold tracking-[0.25em] text-mute uppercase">Explore</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-mute transition-colors hover:text-brand-cyan"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-mute uppercase">Connect</p>
              <SocialLinks className="mt-3" />
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-line pt-5 sm:flex-row">
          <p className="text-center text-sm text-mute">
            © {year} {site.name}. All rights reserved.
          </p>

          <a href="#main-content" className="btn px-4 py-2 text-xs">
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
