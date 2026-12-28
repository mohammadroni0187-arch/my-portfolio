import { homeServices } from "@/data/home";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

export function HomeServices() {
  return (
    <Section label="What I can do" className="home-section home-services">
      <SectionHeading
        align="center"
        eyebrow="What I Can Do"
        title={
          <>
            From interface to <span className="grad">database</span>
          </>
        }
        description="Practical development capabilities supported by the stack and projects in this portfolio."
      />

      <div className="home-services-grid">
        {homeServices.map((service, index) => {
          const Icon = service.icon;

          return (
            <Reveal key={service.title} delay={(index % 3) * 80} className="h-full">
              <article className="home-service-card">
                <div className="home-service-top">
                  <span className="home-card-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="home-service-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
