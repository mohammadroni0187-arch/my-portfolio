import { Contact } from "@/components/sections/Contact";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Md. Roni for frontend development opportunities, freelance projects and collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return <Contact />;
}
