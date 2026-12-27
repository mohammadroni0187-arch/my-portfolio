import { Resume } from "@/components/sections/Resume";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Resume",
  description:
    "View or download the resume of Md. Roni — full-stack web developer skilled in React, Next.js, TypeScript, Node.js and MongoDB.",
  path: "/resume",
});

export default function ResumePage() {
  return <Resume />;
}
