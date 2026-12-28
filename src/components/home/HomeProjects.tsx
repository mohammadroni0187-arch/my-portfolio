import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { cn } from "cn";
import {
  MAX_VISIBLE_TECH,
  featuredProjects,
  projectsHeading,
} from "@/data/projects";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

const homeProjects = featuredProjects.slice(0, 3);

export function HomeProjects() {
  return (
    <Section label="Featured projects" className="home-section home-projects">
      <div className="home-heading-row">
        <SectionHeading
          eyebrow={projectsHeading.eyebrow}
          title={
            <>
              Featured <span className="grad">projects</span>
            </>
          }
          description={projectsHeading.description}
          className="max-w-2xl"
        />

        <Link href="/projects" className="home-link home-heading-link">
          View All Projects
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div className="home-projects-grid">
        {homeProjects.map((project, index) => {
          const featured = index === 0;
          const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH);
          const extra = project.technologies.length - visibleTech.length;

          return (
            <Reveal
              key={project.number}
              delay={featured ? 0 : ((index - 1) % 2) * 80}
              className={cn("h-full", featured && "home-project-feature-wrap")}
            >
              <article
                className={cn("home-project-card", featured && "home-project-card--feature")}
                style={{ "--c": project.color } as CSSProperties}
              >
                <div
                  className={cn(
                    "home-project-inner",
                    featured && "home-project-inner--feature",
                  )}
                >
                  <div className="home-project-media">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} project preview`}
                        fill
                        sizes={
                          featured
                            ? "(min-width: 1024px) 560px, 92vw"
                            : "(min-width: 1024px) 520px, 92vw"
                        }
                        className="object-cover"
                      />
                    ) : (
                      <span className="home-project-media-fallback">{project.title}</span>
                    )}
                  </div>

                  <div className="home-project-body">
                    <p className="home-project-meta">Project / {project.number}</p>
                    <h3>{project.title}</h3>
                    <p className="home-project-category">{project.category}</p>
                    <p className="home-project-desc">{project.description}</p>

                    <ul className="home-project-tags">
                      {visibleTech.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                      {extra > 0 ? (
                        <li className="tag text-brand-cyan">+{extra} more</li>
                      ) : null}
                    </ul>

                    <div className="home-project-links">
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open the ${project.title} live demo in a new tab`}
                        className="btn btn-primary home-card-btn"
                      >
                        Live Demo
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>

                      {project.sources.map((source) => (
                        <a
                          key={source.href}
                          href={source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} ${source.label.toLowerCase()} on GitHub in a new tab`}
                          className="btn home-card-btn"
                        >
                          {source.label}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
