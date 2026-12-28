import { Code2, Database, Monitor, Server, ShieldCheck, Wrench } from "lucide-react";

export const skillsHeading = {
  eyebrow: "My Skills",
  title: "Tech stack",
  description:
    "Tools and technologies I use to build responsive, modern and user-friendly web applications.",
};

export const skillGroups = [
  {
    title: "Languages",
    blurb: "The languages I write every day.",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    blurb: "Fast, accessible and easy-to-maintain interfaces.",
    icon: Monitor,
    skills: ["React", "Next.js", "Tailwind CSS", "DaisyUI", "shadcn/ui", "Responsive Design"],
  },
  {
    title: "Backend",
    blurb: "APIs that power the product.",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST API"],
  },
  {
    title: "Database",
    blurb: "Data models and storage.",
    icon: Database,
    skills: ["MongoDB"],
  },
  {
    title: "Authentication",
    blurb: "Sessions, roles and protected routes.",
    icon: ShieldCheck,
    skills: ["Better Auth", "JWT"],
  },
  {
    title: "Tools and platforms",
    blurb: "Shipping code with a reliable workflow.",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "npm", "Postman", "Vercel", "Netlify"],
  },
];
