"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Download, Send } from "lucide-react";
import { cn } from "cn";
import { site, socials } from "@/data/site";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

type FormErrors = { name?: string; email?: string; message?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(fields: { name: string; email: string; message: string }): FormErrors {
  const errors: FormErrors = {};

  if (fields.name.length < 2) errors.name = "Please tell me your name.";
  if (!EMAIL_PATTERN.test(fields.email)) errors.email = "Please enter a valid email address.";
  if (fields.message.length < 10) errors.message = "Please write at least 10 characters.";

  return errors;
}

export function Contact() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const fields = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const nextErrors = validate(fields);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    // No backend needed: hand the message to the visitor's email app,
    // pre-filled and ready to send.
    const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name}`);
    const body = encodeURIComponent(`${fields.message}\n\n— ${fields.name}\n${fields.email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <Section label="Contact">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Left: message + direct contact methods */}
        <Reveal className="min-w-0">
          <SectionHeading
            level="h1"
            eyebrow="Get In Touch"
            title={
              <>
                Let&apos;s build something <span className="grad">great together.</span>
              </>
            }
            description="I'm open to frontend development opportunities, freelance projects and collaborations. Feel free to reach out if you'd like to work together."
          />

          <ul className="mt-8 space-y-3">
            {socials.map((social) => {
              const Icon = social.icon;

              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-brand-cyan/50 focus-visible:outline-none sm:p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-[color-mix(in_srgb,var(--brand-blue)_12%,transparent)] text-brand-cyan transition duration-300 group-hover:bg-brand group-hover:text-[color:var(--on-brand)]">
                      <Icon size={21} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold text-ink">{social.label}</p>
                      <p className="truncate text-sm text-mute">
                        {social.label === "Email"
                          ? site.email
                          : social.href.replace("https://", "")}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="ml-auto shrink-0 text-mute transition group-hover:text-brand-cyan"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={site.resumePath}
            download={site.resumeDownloadName}
            className="btn mt-6"
          >
            <Download size={17} aria-hidden="true" />
            Download Resume
          </a>
        </Reveal>

        {/* Right: contact form */}
        <Reveal delay={140} className="min-w-0">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            className="card p-6 sm:p-8"
          >
            <h2 className="font-heading text-xl font-bold text-ink">Send me a message</h2>
            <p className="mt-2 text-sm text-mute">
              Fill in the form and it will open in your email app, ready to send.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-ink">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={cn("field", errors.name && "border-destructive")}
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-2 text-sm text-destructive">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-ink">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={cn("field", errors.email && "border-destructive")}
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-2 text-sm text-destructive">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, opportunity or idea..."
                  required
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={cn("field min-h-36 resize-y", errors.message && "border-destructive")}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-2 text-sm text-destructive">
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-7 w-full py-3">
              Send Message
              <Send size={17} aria-hidden="true" />
            </button>

            <p
              role="status"
              aria-live="polite"
              className="mt-4 min-h-5 text-center text-sm text-mute"
            >
              {status === "sent"
                ? "Your email app should be opening — if not, email me directly."
                : status === "error"
                  ? "Please fix the highlighted fields and try again."
                  : ""}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
