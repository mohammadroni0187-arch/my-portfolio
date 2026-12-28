import { Code2, GraduationCap, Layers, Mail, MapPin, Rocket, Target } from "lucide-react";
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
} from "react-icons/si";
import { site } from "@/data/site";

export const aboutHeading = {
  eyebrow: "About Me",
  titleLead: "Turning ideas into",
  titleHighlight: "real products",
  description:
    "I'm a web developer focused on building modern, responsive and user-friendly web applications. I work with React, Next.js and TypeScript, and I enjoy learning by building projects and solving development challenges.",
};

export const aboutGoal = {
  title: "My goal",
  description:
    "My goal is to become a stronger developer by improving my problem-solving skills, writing maintainable code and creating useful digital experiences. I moved from a BBS degree into web development and keep improving through consistent practice.",
};

export const aboutHighlights = [
  {
    icon: Code2,
    title: "Clean Development",
    description:
      "Building reusable components and maintainable code with modern web technologies.",
  },
  {
    icon: Rocket,
    title: "Real Projects",
    description:
      "Learning through practical projects, debugging and solving real-world problems.",
  },
  {
    icon: Target,
    title: "Continuous Growth",
    description:
      "Improving my development skills through consistent practice and learning.",
  },
];

export const aboutStack = [
  { label: "Frontend", icons: [SiReact, SiNextdotjs] },
  { label: "Backend", icons: [SiNodedotjs, SiExpress] },
  { label: "Database", icons: [SiMongodb] },
  { label: "Tools", icons: [SiGit, SiGithub] },
];

export const aboutFacts = [
  { icon: MapPin, label: "Based in", value: site.location },
  { icon: Layers, label: "Focus", value: "Full-stack web development" },
  { icon: GraduationCap, label: "Education", value: site.education.degree },
  { icon: Mail, label: "Email", value: site.email },
];
