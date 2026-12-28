import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { site, socials } from "@/data/site";
import { contactHeading } from "@/data/contact";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

const externalSocials = socials.filter((social) => social.external);

export function HomeContactCta() {
  return (
    <Section label="Contact" className="home-section home-contact">
      <Reveal>
        <div className="home-contact-panel">
          <SectionHeading
            align="center"
            eyebrow={contactHeading.eyebrow}
            title={
              <>
                {contactHeading.titleLead}{" "}
                <span className="grad">{contactHeading.titleHighlight}</span>
              </>
            }
            description={contactHeading.description}
          />

          <div className="home-contact-actions">
            <Link href="/contact" className="btn btn-primary">
              Contact Me
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <a href={`mailto:${site.email}`} className="btn">
              <Mail size={16} aria-hidden="true" />
              Email Me
            </a>
          </div>

          <ul className="home-contact-links">
            {externalSocials.map((social) => {
              const Icon = social.icon;

              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="home-contact-pill"
                  >
                    <Icon size={17} aria-hidden="true" />
                    {social.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
