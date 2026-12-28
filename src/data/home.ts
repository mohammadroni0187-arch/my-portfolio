import {
  Code2,
  Database,
  LayoutDashboard,
  MonitorSmartphone,
  PlugZap,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Layers,
  Target,
} from "lucide-react";

export const homeServices = [
  {
    title: "Responsive Frontend Development",
    description:
      "Modern, user-friendly interfaces with React, Next.js and Tailwind CSS that adapt cleanly across screen sizes.",
    icon: MonitorSmartphone,
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "End-to-end products that connect a Next.js interface with Node.js and Express APIs backed by MongoDB.",
    icon: Layers,
  },
  {
    title: "REST API Development",
    description:
      "Express.js REST APIs that connect the frontend to application logic and data.",
    icon: PlugZap,
  },
  {
    title: "Authentication & Roles",
    description:
      "Better Auth and JWT authentication with protected routes and role-based access.",
    icon: ShieldCheck,
  },
  {
    title: "Dashboard Development",
    description:
      "Buyer, seller, student, tutor and admin dashboards shaped around real project workflows.",
    icon: LayoutDashboard,
  },
  {
    title: "Database Integration",
    description:
      "MongoDB data models and storage wired into practical, data-driven features.",
    icon: Database,
  },
];

export const homePrinciples = [
  {
    title: "Clean, maintainable code",
    description:
      "Building reusable components and clear structure that are easy to maintain and build on.",
    icon: Code2,
  },
  {
    title: "Problem-solving mindset",
    description:
      "Learning through real projects, debugging and solving practical development challenges.",
    icon: Target,
  },
  {
    title: "Responsive by default",
    description:
      "Interfaces built to stay usable and balanced from small phones to wide desktops.",
    icon: Smartphone,
  },
  {
    title: "Continuous learning",
    description:
      "Improving through consistent practice, feedback and iteration on real projects.",
    icon: RefreshCw,
  },
];
