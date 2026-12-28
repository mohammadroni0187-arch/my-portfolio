import Link from "next/link";
import {
  aboutFacts,
  aboutGoal,
  aboutHeading,
  aboutHighlights,
  aboutStack,
} from "@/data/about";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Reveal";

export function About() {
  return (
    <Section label="About me">
      <SectionHeading
        level="h1"
        eyebrow={aboutHeading.eyebrow}
        title={
          <>
            {aboutHeading.titleLead}{" "}
            <span className="grad">{aboutHeading.titleHighlight}</span>
          </>
        }
        description={aboutHeading.description}
      />

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Reveal>
          <Card className="h-full">
            <h2 className="font-heading text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-[-0.02em] text-ink">
              {aboutGoal.title}
            </h2>
            <p className="mt-4 leading-8 text-mute">{aboutGoal.description}</p>

            <div className="mt-6">
              <Link href="/experience" className="btn">
                My journey
              </Link>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={100}>
          <Card className="h-full">
            <h2 className="font-heading text-xl font-bold text-ink">What I work with</h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {aboutStack.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-line px-3 py-5 text-center text-sm font-bold text-ink"
                >
                  <p className="mb-2 flex items-center justify-center gap-3 text-2xl text-brand-cyan">
                    {item.icons.map((Icon, index) => (
                      <Icon key={index} aria-hidden="true" />
                    ))}
                  </p>
                  {item.label}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {aboutHighlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal key={item.title} delay={index * 100}>
              <Card className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-[color-mix(in_srgb,var(--brand-blue)_12%,transparent)] text-brand-cyan">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 leading-7 text-mute">{item.description}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {aboutFacts.map((fact) => {
            const Icon = fact.icon;

            return (
              <div
                key={fact.label}
                className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 backdrop-blur"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-[color-mix(in_srgb,var(--brand-blue)_12%,transparent)] text-brand-cyan">
                  <Icon size={17} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <dt className="text-xs tracking-wider text-mute uppercase">{fact.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold break-words text-ink">
                    {fact.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </Reveal>
    </Section>
  );
}
