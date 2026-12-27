import { Code2, Database, Monitor, Server, ShieldCheck, Wrench } from "lucide-react";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Reveal";

const skillGroups = [
  {
    title: "Languages",
    blurb: "The languages I write every day.",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    blurb: "Fast, accessible and easy-to-maintain interfaces.",
    icon: Monitor,
    skills: ["React", "Next.js", "Tailwind CSS", "DaisyUI", "shadcn/ui", "Responsive Design"],
  },
  {
    title: "Backend",
    blurb: "APIs that power the product.",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST API"],
  },
  {
    title: "Database",
    blurb: "Data models and storage.",
    icon: Database,
    skills: ["MongoDB"],
  },
  {
    title: "Authentication",
    blurb: "Sessions, roles and protected routes.",
    icon: ShieldCheck,
    skills: ["Better Auth", "JWT"],
  },
  {
    title: "Tools and platforms",
    blurb: "Shipping code with a reliable workflow.",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "npm", "Postman", "Vercel", "Netlify"],
  },
];

export function Skills() {
  return (
    <Section label="Skills">
      <SectionHeading
        level="h1"
        eyebrow="My Skills"
        title="Tech stack"
        description="Tools and technologies I use to build responsive, modern and user-friendly web applications."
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
