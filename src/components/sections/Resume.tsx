import { Download, Eye, FileText } from "lucide-react";
import { site } from "@/data/site";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Reveal";

export function Resume() {
  return (
    <Section label="Resume">
      <SectionHeading
        level="h1"
        eyebrow="Resume"
        title={
          <>
            One page, <span className="grad">everything about me</span>
          </>
        }
        description="Skills, projects, experience and education collected in a single document you can view in the browser or download as a PDF."
      />

      <Reveal className="mt-10">
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-line bg-[color-mix(in_srgb,var(--brand-blue)_12%,transparent)] text-brand-cyan">
              <FileText size={36} aria-hidden="true" />
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-mute uppercase">
                PDF document
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.02em] text-ink">
                {site.name} — {site.role}
              </h2>
              <p className="mt-2 max-w-xl leading-7 text-mute">
                View the resume online without leaving the site, or download a copy to keep and
                share.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-6">
            <a
              href={site.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Eye size={17} aria-hidden="true" />
              View Resume
            </a>

            <a
              href={site.resumePath}
              download={site.resumeDownloadName}
              className="btn"
            >
              <Download size={17} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </Card>
      </Reveal>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <Reveal delay={80}>
          <Card className="h-full">
            <h2 className="font-heading text-xl font-bold text-ink">Education</h2>
            <p className="mt-4 font-semibold text-ink">{site.education.degree}</p>
            <p className="mt-1 text-sm text-mute">{site.education.institution}</p>
            <p className="mt-1 text-sm text-brand-cyan">{site.education.period}</p>
          </Card>
        </Reveal>

        <Reveal delay={160}>
          <Card className="h-full">
            <h2 className="font-heading text-xl font-bold text-ink">Let&apos;s talk</h2>
            <p className="mt-4 leading-7 text-mute">
              Prefer a conversation first? Send me an email and I&apos;ll get back to you as soon
              as I can.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-sm font-semibold break-all text-brand-cyan transition-colors hover:text-ink"
            >
              {site.email}
            </a>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
