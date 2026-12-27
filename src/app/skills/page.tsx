import { Skills } from "@/components/sections/Skills";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Skills",
  description:
    "The tech stack Md. Roni works with: JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express.js, MongoDB and more.",
  path: "/skills",
});

export default function SkillsPage() {
  return <Skills />;
}
