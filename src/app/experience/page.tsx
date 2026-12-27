import { Experience } from "@/components/sections/Experience";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Experience",
  description:
    "Md. Roni's experience and education — freelance web development with Next.js, TypeScript and MongoDB, and a Bachelor of Business Studies background.",
  path: "/experience",
});

export default function ExperiencePage() {
  return <Experience />;
}
