import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { experienceHeading, timeline } from "@/data/experience";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

const itemIcons = {
  experience: Briefcase,
  education: GraduationCap,
} as const;

export function HomeJourney() {
  return (
    <Section label="Experience and journey" className="home-section home-journey">
      <div className="home-heading-row">
        <SectionHeading
          eyebrow={experienceHeading.eyebrow}
          title="Experience & journey"
          description={experienceHeading.description}
          className="max-w-2xl"
        />

        <Link href="/experience" className="home-link home-heading-link">
          View Experience
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <ol className="home-journey-grid">
        {timeline.map((item, index) => {
          const Icon = itemIcons[item.type];

          return (
            <li key={item.role} className="home-journey-item">
              <Reveal delay={index * 100} className="h-full">
                <article className="home-journey-card">
                  <div className="home-journey-top">
                    <span className="home-card-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="home-journey-period">{item.period}</span>
                  </div>

                  <h3>{item.role}</h3>
                  <p className="home-journey-org">{item.org}</p>

                  <ul className="home-journey-points">
                    {item.points.slice(0, 2).map((point) => (
                      <li key={point}>
                        <span aria-hidden="true" className="home-journey-bullet" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
