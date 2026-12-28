import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skillGroups, skillsHeading } from "@/data/skills";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

const homeSkillTitles = ["Frontend", "Backend", "Database", "Tools and platforms"];
const homeSkillGroups = skillGroups.filter((group) => homeSkillTitles.includes(group.title));

export function HomeSkills() {
  return (
    <Section label="Technical skills" className="home-section home-skills">
      <div className="home-heading-row">
        <SectionHeading
          eyebrow={skillsHeading.eyebrow}
          title="Technical skills"
          description={skillsHeading.description}
          className="max-w-2xl"
        />

        <Link href="/skills" className="home-link home-heading-link">
          View All Skills
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div className="home-skills-grid">
        {homeSkillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <Reveal key={group.title} delay={(index % 4) * 80} className="h-full">
              <article className="home-skill-card">
                <div className="home-skill-card-top">
                  <span className="home-card-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="home-skill-index">{String(index + 1).padStart(2, "0")}</span>
                </div>

                <h3>{group.title}</h3>
                <p>{group.blurb}</p>

                <ul className="home-skill-tags">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
