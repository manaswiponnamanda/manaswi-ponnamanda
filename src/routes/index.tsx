import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Cpu,
  Ear,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  School,
  Shuffle,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Fragment, type ReactNode } from "react";

import { Navbar } from "@/components/portfolio/Navbar";
import { Reveal } from "@/components/portfolio/Reveal";
import {
  about,
  contact,
  education,
  hobbies,
  profile,
  projects,
  softSkills,
  technicalSkills,
} from "@/data/portfolio";

const title = `${profile.name} — BCA Student & Aspiring Software Developer`;
const description =
  `Portfolio of ${profile.name}, a BCA student and aspiring software developer: education, technical skills, projects and contact details.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const educationIcons: LucideIcon[] = [GraduationCap, BookOpen, School];
const softSkillIcons: LucideIcon[] = [MessageCircle, Users, Shuffle, Ear];
const hobbyIcons: LucideIcon[] = [Palette, Compass, Cpu];

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .3z" />
    </svg>
  );
}

function Section({
  id,
  eyebrow,
  heading,
  tinted = false,
  compact = false,
  children,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  tinted?: boolean;
  /** Less space under the heading, for sections that start with a line of text */
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-20 sm:py-24 ${tinted ? "bg-surface" : ""}`}>
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className={`max-w-2xl ${compact ? "mb-5" : "mb-12"}`}>
          <p className="mb-3 inline-block rounded-full bg-lavender px-3 py-1 text-xs font-semibold tracking-widest text-accent-foreground uppercase">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{heading}</h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-brand" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

const cardBase =
  "rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift";
const cardClass = `${cardBase} p-6`;

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />

      <main>
        {/* 1. HOME */}
        <section id="home" className="relative bg-soft pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-96 rounded-full bg-primary-glow/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-24 size-96 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl px-5 text-center">
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-sm font-medium text-secondary-foreground">
                <span className="size-2 rounded-full bg-brand" />
                Open to internships &amp; entry-level roles
              </p>
              <h1 className="text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
                Hi, I'm <span className="text-brand">{profile.name}</span>
              </h1>
              <p className="mt-4 font-display text-lg font-medium text-secondary-foreground sm:text-xl">
                {profile.role}
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.goal}
              </p>
              <p className="mt-5 text-sm text-muted-foreground">
                <MapPin className="mr-1.5 inline size-4 -translate-y-px text-primary" />
                {profile.location}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lift transition-transform duration-300 hover:-translate-y-0.5"
                >
                  View My Projects
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card px-6 py-3 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-secondary"
                >
                  Contact Me
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. ABOUT */}
        <Section id="about" eyebrow="About Me" heading={about.heading}>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={120} className="grid content-start gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {about.highlights.map((h) => (
                <div key={h.label} className={`${cardClass} flex items-center gap-4 lg:p-5`}>
                  <span className="font-display text-3xl font-bold text-brand">{h.value}</span>
                  <span className="text-sm text-muted-foreground">{h.label}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </Section>

        {/* 3. EDUCATION */}
        <Section id="education" eyebrow="Education" heading="My academic journey" tinted>
          <ol className="relative space-y-6 border-l-2 border-primary/20 pl-8 sm:pl-10">
            {education.map((e, i) => {
              const Icon = educationIcons[i % educationIcons.length] ?? GraduationCap;
              return (
                <li key={e.degree} className="relative">
                  <span className="absolute top-6 -left-[3.05rem] grid size-10 place-items-center rounded-full bg-brand text-primary-foreground shadow-soft sm:-left-[3.55rem]">
                    <Icon className="size-5" />
                  </span>
                  <Reveal delay={i * 100} className={cardClass}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="min-w-0 text-lg font-semibold sm:text-xl">{e.degree}</h3>
                      {e.period && (
                        <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                          {e.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-medium text-primary">{e.institution}</p>
                    {e.details && <p className="mt-3 text-sm text-muted-foreground">{e.details}</p>}
                    <p className="mt-3 text-base font-semibold">{e.score}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Section>

        {/* 4. TECHNICAL SKILLS */}
        <Section id="skills" eyebrow="Technical Skills" heading="Tools and languages I work with">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technicalSkills.map((s, i) => (
              <Reveal key={s.name} delay={i * 60} className={cardClass}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold">{s.name}</h3>
                  {typeof s.level === "number" ? (
                    <span className="text-sm font-semibold text-primary">{s.level}%</span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-secondary px-3 py-0.5 text-xs font-semibold text-secondary-foreground">
                      {s.level}
                    </span>
                  )}
                </div>
                {typeof s.level === "number" ? (
                  <div
                    role="progressbar"
                    aria-label={s.name}
                    aria-valuenow={s.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-4 h-2.5 overflow-hidden rounded-full bg-secondary"
                  >
                    <div className="skill-bar h-full rounded-full bg-brand" style={{ width: `${s.level}%` }} />
                  </div>
                ) : (
                  <p className="mt-3 text-xs leading-4 text-muted-foreground">Currently learning</p>
                )}
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 5. PROJECTS */}
        <Section id="projects" eyebrow="Projects" heading="Academic and personal work" tinted>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className={`${cardBase} group flex flex-col overflow-hidden`}>
                <div className="h-1.5 bg-brand" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="min-w-0 text-xl font-semibold">{p.title}</h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        p.type === "Academic"
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-lavender text-accent-foreground"
                      }`}
                    >
                      {p.type}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      View project <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 6. SOFT SKILLS */}
        <Section id="soft-skills" eyebrow="Soft Skills" heading="How I work with people">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {softSkills.map((s, i) => {
              const Icon = softSkillIcons[i % softSkillIcons.length] ?? Users;
              return (
                <Reveal key={s.name} delay={i * 80} className={`${cardClass} text-center`}>
                  <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-secondary text-primary">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                </Reveal>
              );
            })}
          </div>
        </Section>

        {/* 7. HOBBIES */}
        <Section id="hobbies" eyebrow="Hobbies" heading="What I enjoy outside of coding" tinted>
          <div className="grid gap-5 md:grid-cols-3">
            {hobbies.map((h, i) => {
              const Icon = hobbyIcons[i % hobbyIcons.length] ?? Palette;
              return (
                <Reveal key={h.name} delay={i * 80} className={`${cardClass} flex items-start gap-4`}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-lavender text-lavender-strong">
                    <Icon className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">{h.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{h.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Section>

        {/* 8. CONTACT */}
        <Section id="contact" eyebrow="Contact" heading="Let's get in touch" compact>
          <Reveal className="mb-8 max-w-2xl text-base text-muted-foreground sm:text-lg">
            I'm open to internships, entry-level opportunities and collaborations. Reach out through
            any of the links below.
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: <Mail className="size-6" />, external: false },
              { label: "LinkedIn", value: contact.linkedin.label, href: contact.linkedin.url, icon: <LinkedinIcon className="size-6" />, external: true },
              { label: "GitHub", value: contact.github.label, href: contact.github.url, icon: <GithubIcon className="size-6" />, external: true },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 80} className="min-w-0">
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`${cardClass} group flex h-full items-center gap-4`}
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-primary-foreground">
                    {c.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted-foreground">{c.label}</span>
                    <span className="block text-sm leading-snug font-semibold [overflow-wrap:anywhere] sm:text-base lg:text-sm">
                      {/* long links may wrap after a slash rather than mid-word */}
                      {c.value.split("/").map((part, n) => (
                        <Fragment key={n}>
                          {n > 0 && (
                            <>
                              /<wbr />
                            </>
                          )}
                          {part}
                        </Fragment>
                      ))}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
              </Reveal>
            ))}
          </div>
        </Section>
      </main>

      <footer className="bg-brand py-8 text-center text-sm text-primary-foreground">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
