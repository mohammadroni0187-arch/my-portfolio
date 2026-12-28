import { homePrinciples } from "@/data/home";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

export function HomeWhyMe() {
  return (
    <Section label="Why work with me" className="home-section home-why">
      <div className="home-why-grid">
        <Reveal>
          <div className="home-why-intro">
            <SectionHeading
              eyebrow="Why Work With Me"
              title={
                <>
                  A thoughtful way to{" "}
                  <span className="grad">build for the web</span>
                </>
              }
              description="I focus on clean code, practical problem solving and interfaces that work well on every screen."
            />
          </div>
        </Reveal>

        <div className="home-principles">
          {homePrinciples.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <Reveal key={principle.title} delay={index * 80} className="h-full">
                <article className="home-principle">
                  <div className="home-principle-head">
                    <span className="home-principle-icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3>{principle.title}</h3>
                  </div>
                  <p>{principle.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
