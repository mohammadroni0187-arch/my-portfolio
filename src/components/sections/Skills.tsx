import { skillGroups, skillsHeading } from "@/data/skills";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Reveal";

export function Skills() {
  return (
    <Section label="Skills">
      <SectionHeading
        level="h1"
        eyebrow={skillsHeading.eyebrow}
        title={skillsHeading.title}
        description={skillsHeading.description}
      />

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <Reveal key={group.title} delay={(index % 3) * 90} className="h-full">
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-[color-mix(in_srgb,var(--brand-blue)_12%,transparent)] text-brand-cyan">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-ink">{group.title}</h2>
                    <p className="text-sm text-mute">{group.blurb}</p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
