import { Projects } from "@/components/sections/Projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Featured projects by Md. Roni including PixelMart, MentorLagbe and Bazar-Dor, plus other full-stack and frontend web applications with live demos and source code.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <Projects />;
}
