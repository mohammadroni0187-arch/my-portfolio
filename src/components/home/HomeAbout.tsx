import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutFacts, aboutGoal, aboutHeading } from "@/data/about";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

const snapshotFacts = aboutFacts.slice(0, 3);

export function HomeAbout() {
  return (
    <Section label="About me" className="home-section home-about">
      <div className="home-about-grid">
        <Reveal>
          <SectionHeading
            eyebrow={aboutHeading.eyebrow}
            title={
              <>
                {aboutHeading.titleLead}{" "}
                <span className="grad">{aboutHeading.titleHighlight}</span>
              </>
            }
            description={aboutHeading.description}
          />

          <p className="mt-5 max-w-2xl leading-8 text-mute">{aboutGoal.description}</p>

          <Link href="/about" className="home-link mt-6">
            Learn More About Me
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={120}>
          <div className="home-about-panel">
            <p className="home-about-panel-label">Quick snapshot</p>

            <dl className="home-facts">
              {snapshotFacts.map((fact) => {
                const Icon = fact.icon;

                return (
                  <div key={fact.label} className="home-fact">
                    <span className="home-fact-icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            <span className="home-about-mark" aria-hidden="true">
              &lt;/&gt;
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
