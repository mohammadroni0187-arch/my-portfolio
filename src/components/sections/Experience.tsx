import { Briefcase, GraduationCap } from "lucide-react";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Reveal";

type TimelineItem = {
  type: "experience" | "education";
  role: string;
  org: string;
  period: string;
  points: string[];
};

const timeline: TimelineItem[] = [
  {
    type: "experience",
    role: "Freelance Web Developer",
    org: "Self-employed",
    period: "2026 — Present",
    points: [
      "Building responsive, production-ready websites with Next.js, TypeScript and Tailwind CSS.",
      "Turning client ideas into deployed products on Vercel with MongoDB-backed data.",
      "Writing clean, reusable components and iterating on feedback until the UI feels right.",
    ],
  },
  {
    type: "education",
    role: "Bachelor of Business Studies (BBS)",
    org: "Chengarchar Gov. Degree College",
    period: "2017 — 2022",
    points: [
      "Completed Bachelor of Business Studies (BBS) with coursework in management, accounting, and business administration.",
      "Developed strong analytical reasoning, structured planning, and collaborative problem-solving skills.",
      "Applied structured learning and discipline toward transitioning into modern software and web development.",
    ],
  },
];

const columns = [
  { type: "experience", title: "Experience", icon: Briefcase },
  { type: "education", title: "Education", icon: GraduationCap },
] as const;

export function Experience() {
  return (
    <Section label="Experience and education">
      <SectionHeading
        level="h1"
        align="center"
        eyebrow="My Journey"
        title="Experience & education"
        description="Where I have been learning and building — one project, one concept and one debug session at a time."
      />

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
        {columns.map((column, columnIndex) => {
          const ColumnIcon = column.icon;
          const items = timeline.filter((item) => item.type === column.type);

          return (
            <Reveal key={column.type} delay={columnIndex * 120}>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-[color-mix(in_srgb,var(--brand-blue)_12%,transparent)] text-brand-cyan">
                  <ColumnIcon size={21} aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-ink">{column.title}</h2>
              </div>

              <ol className="timeline space-y-5">
                {items.map((item) => (
                  <li key={item.role} className="relative">
                    <span aria-hidden="true" className="timeline-dot" />

                    <Card className="p-5 sm:p-6">
                      <span className="inline-block rounded-full border border-line bg-[color-mix(in_srgb,var(--brand-blue)_12%,transparent)] px-3 py-1 text-xs font-semibold text-brand-cyan">
                        {item.period}
                      </span>

                      <h3 className="mt-3 font-heading text-xl font-bold text-ink">{item.role}</h3>
                      <p className="mt-1 text-sm font-semibold text-brand-cyan">{item.org}</p>

                      <ul className="mt-4 space-y-2.5">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3 text-[15px] leading-7 text-mute">
                            <span
                              aria-hidden="true"
                              className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan/60"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </li>
                ))}
              </ol>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
