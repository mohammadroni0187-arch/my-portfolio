export type TimelineItem = {
  type: "experience" | "education";
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experienceHeading = {
  eyebrow: "My Journey",
  title: "Experience & education",
  description:
    "Where I have been learning and building — one project, one concept and one debug session at a time.",
};

export const timeline: TimelineItem[] = [
  {
    type: "experience",
    role: "Freelance Web Developer",
    org: "Self-employed",
    period: "2026 — Present",
    points: [
      "Building responsive, production-ready websites with Next.js, TypeScript and Tailwind CSS.",
      "Turning client ideas into deployed products on Vercel with MongoDB-backed data.",
      "Writing clean, reusable components and iterating on feedback until the UI feels right.",
    ],
  },
  {
    type: "education",
    role: "Bachelor of Business Studies (BBS)",
    org: "Chengarchar Gov. Degree College",
    period: "2017 — 2022",
    points: [
      "Completed Bachelor of Business Studies (BBS) with coursework in management, accounting, and business administration.",
      "Developed strong analytical reasoning, structured planning, and collaborative problem-solving skills.",
      "Applied structured learning and discipline toward transitioning into modern software and web development.",
    ],
  },
];
