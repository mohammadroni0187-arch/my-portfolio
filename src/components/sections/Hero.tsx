import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { site } from "@/data/site";
import { Reveal } from "@/components/common/Reveal";
import { SocialLinks } from "@/components/common/SocialLinks";
import { RoleRotator } from "@/components/sections/RoleRotator";

const floatingTech = [
  {
    label: "React",
    Icon: SiReact,
    color: "#22b8e6",
    className: "-left-2 top-[12%] sm:-left-7",
    delay: "0s",
  },
  {
    label: "TypeScript",
    Icon: SiTypescript,
    color: "#3b82f6",
    className: "-left-3 top-[48%] sm:-left-9",
    delay: "-2s",
  },
  {
    label: "Next.js",
    Icon: SiNextdotjs,
    color: "var(--ink)",
    className: "-right-2 top-[8%] sm:-right-6",
    delay: "-3s",
  },
  {
    label: "Node.js",
    Icon: SiNodedotjs,
    color: "#5fa04e",
    className: "-right-3 top-[42%] sm:-right-9",
    delay: "-1s",
  },
  {
    label: "MongoDB",
    Icon: SiMongodb,
    color: "#47a248",
    className: "-right-2 bottom-[18%] sm:-right-5",
    delay: "-4s",
  },
] as const;

const marqueeTech = [
  { label: "React", Icon: SiReact },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "TypeScript", Icon: SiTypescript },
  { label: "Node.js", Icon: SiNodedotjs },
  { label: "Express.js", Icon: SiExpress },
  { label: "MongoDB", Icon: SiMongodb },
  { label: "Tailwind CSS", Icon: SiTailwindcss },
  { label: "Git", Icon: SiGit },
  { label: "GitHub", Icon: SiGithub },
] as const;

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative isolate flex flex-1 flex-col overflow-hidden lg:min-h-[calc(100svh-60px)]"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 -z-10 h-[26rem] w-[26rem] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--brand-violet) 28%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-32 -z-10 h-[24rem] w-[24rem] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 22%, transparent), transparent 70%)",
        }}
      />

      {/* Decorative wave */}
      <svg
        className="wave"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hero-wave-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--brand-violet)" />
            <stop offset="1" stopColor="var(--brand-blue)" />
          </linearGradient>
        </defs>
        <path
          d="M0 470C250 380 420 560 700 440S1050 250 1200 300"
          fill="none"
          stroke="url(#hero-wave-gradient)"
          strokeWidth="2"
        />
        <path
          d="M0 520C300 430 500 600 780 480S1080 350 1200 380V600H0Z"
          fill="url(#hero-wave-gradient)"
          opacity="0.14"
        />
      </svg>

      <div className="mx-auto grid w-full max-w-[1140px] flex-1 grid-cols-1 items-center gap-6 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-4">
        {/* Copy */}
        <div className="order-2 min-w-0 lg:order-1">
          <Reveal>
            <p className="mb-4">
              <span className="hello">👋 Hello, I&apos;m</span>
            </p>

            <h1 className="font-heading text-[clamp(3rem,9vw,6rem)] leading-[1] font-extrabold tracking-[-0.04em] text-ink">
              Md. <span className="grad">Roni</span>
            </h1>

            <h2 className="mt-3 mb-3 font-heading text-[clamp(1.4rem,3.4vw,2.3rem)] font-bold text-ink">
              {site.role}
            </h2>

            <p className="font-heading text-base font-semibold text-ink sm:text-lg">
              I build <RoleRotator />
            </p>

            <p className="mt-2 max-w-xl leading-8 text-mute">
              I build responsive web applications with React, Next.js, TypeScript and Node.js,
              from the interface to the database.
            </p>

            <div className="hero-actions mt-6">
              <Link href="/projects" className="btn btn-primary">
                View Projects
              </Link>
              <a
                href={site.resumePath}
                download={site.resumeDownloadName}
                className="btn"
              >
                <Download size={16} aria-hidden="true" />
                Download Resume
              </a>
              <Link href="/contact" className="btn">
                Contact Me
              </Link>
            </div>

            <SocialLinks className="mt-5" />
          </Reveal>
        </div>

        {/* Photo with glow ring and floating tech icons */}
        <Reveal delay={150} className="order-1 mx-auto w-full max-w-[390px] lg:order-2">
          <div className="photo-frame">
            <Image
              src={site.image}
              alt={`Portrait of ${site.name}`}
              width={868}
              height={845}
              priority
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 78vw"
            />

            {floatingTech.map(({ label, Icon, color, className, delay }) => (
              <span
                key={label}
                title={label}
                aria-hidden="true"
                className={`chip ${className}`}
                style={{ color, animationDelay: delay }}
              >
                <Icon />
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Tech marquee */}
      <div className="marquee mt-auto" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div key={group} className="flex">
              {marqueeTech.map(({ label, Icon }) => (
                <span key={`${group}-${label}`} className="marquee-item">
                  <Icon aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
