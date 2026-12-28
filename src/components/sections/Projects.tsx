import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { cn } from "cn";
import { site } from "@/data/site";
import {
  MAX_VISIBLE_TECH,
  featuredProjects,
  moreProjects,
  projectsHeading,
} from "@/data/projects";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Reveal";

export function Projects() {
  return (
    <Section label="Projects">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <SectionHeading
          level="h1"
          eyebrow={projectsHeading.eyebrow}
          title={projectsHeading.title}
          description={projectsHeading.description}
          className="max-w-2xl"
        />

        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-lg text-sm font-semibold text-brand-cyan transition-colors hover:text-ink"
        >
          Explore GitHub
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>

      {/* Featured projects */}
      <div className="mt-10 space-y-7">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.number} delay={(index % 2) * 80}>
            <Card
              data-reverse={index % 2 === 1}
              className="project-row grid grid-cols-1 items-center gap-6 p-4 sm:p-6 lg:grid-cols-2 lg:gap-8"
            >
              <div
                className={cn(index % 2 === 1 && "lg:order-2")}
                style={{ "--c": project.color } as CSSProperties}
              >
                {project.image ? (
                  <div className="shot shot-photo">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} project preview`}
                      fill
                      sizes="(min-width: 1024px) 540px, (min-width: 640px) 90vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="shot" aria-hidden="true">
                    <p className="shot-title">{project.title}</p>
                    <p className="shot-cat">{project.category}</p>
                  </div>
                )}
              </div>

              <div style={{ "--c": project.color } as CSSProperties}>
                <p className="text-xs font-semibold tracking-[0.22em] text-mute uppercase">
                  Project / {project.number}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-3 leading-7 text-mute">{project.description}</p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 leading-7 text-mute">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.color }}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open the ${project.title} live demo in a new tab`}
                    className="btn btn-primary px-4 py-2.5 text-sm"
                  >
                    Live Demo
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>

                  {project.sources.map((source) => (
                    <a
                      key={source.href}
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} ${source.label.toLowerCase()} on GitHub in a new tab`}
                      className="btn px-4 py-2.5 text-sm"
                    >
                      {source.label}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* More projects */}
      <h2 className="mt-14 font-heading text-[clamp(1.6rem,3.5vw,2.2rem)] font-extrabold tracking-[-0.02em] text-ink">
        More projects
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {moreProjects.map((project, index) => {
          const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH);
          const extra = project.technologies.length - visibleTech.length;

          return (
            <Reveal key={project.number} delay={(index % 2) * 90} className="h-full">
              <Card
                className="flex h-full flex-col p-5 sm:p-6"
                style={{ "--c": project.color } as CSSProperties}
              >
                <p className="text-xs font-semibold tracking-[0.22em] text-mute uppercase">
                  Project / {project.number}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-ink">{project.title}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-cyan">{project.category}</p>
                <p className="mt-3 leading-7 text-mute">{project.description}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {visibleTech.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                  {extra > 0 ? (
                    <li className="tag text-brand-cyan">+{extra} more</li>
                  ) : null}
                </ul>

                <div className="mt-auto flex flex-wrap gap-3 border-t border-line pt-5">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open the ${project.title} live demo in a new tab`}
                    className="btn btn-primary px-4 py-2.5 text-sm"
                  >
                    Live Demo
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>

                  {project.sources.map((source) => (
                    <a
                      key={source.href}
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub in a new tab`}
                      className="btn px-4 py-2.5 text-sm"
                    >
                      {source.label}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
