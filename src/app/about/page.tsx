import { About } from "@/components/sections/About";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Learn more about Md. Roni — a full-stack web developer turning ideas into modern, responsive web products with React, Next.js, TypeScript and MongoDB.",
  path: "/about",
});

export default function AboutPage() {
  return <About />;
}
