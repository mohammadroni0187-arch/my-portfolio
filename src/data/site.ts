import type { ComponentType } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

/**
 * Single source of truth for every personal link/detail used across the site.
 * Update these values once and the Navbar, Footer, Hero and Contact all update.
 */
export const site = {
  name: "Md. Roni",
  image: "/Image.png",
  role: "Full-Stack Web Developer",
  location: "Bangladesh",
  email: "mohammadroni0187@gmail.com",
  github: "https://github.com/mohammadroni0187-arch",
  linkedin: "https://www.linkedin.com/in/md-roni-2034733a2/",
  /** Resume stored in `public/`; used for both viewing and downloading. */
  resumePath: "/Full_Stack_Web_Developer.pdf",
  resumeDownloadName: "Mohammad_Roni_Resume.pdf",
  education: {
    degree: "Bachelor of Business Studies (BBS)",
    institution: "Chengarchar Gov. Degree College",
    period: "2017 — 2022",
  },
} as const;

export type Social = {
  label: string;
  href: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  external: boolean;
};

export const socials: Social[] = [
  { label: "GitHub", href: site.github, icon: FaGithub, external: true },
  { label: "LinkedIn", href: site.linkedin, icon: FaLinkedin, external: true },
  { label: "Email", href: `mailto:${site.email}`, icon: FaEnvelope, external: false },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;

export type RouteHref = (typeof navLinks)[number]["href"];
