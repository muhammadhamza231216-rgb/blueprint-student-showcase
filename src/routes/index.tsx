import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Mail, Github, Linkedin, ExternalLink, GraduationCap, Sparkles, Target, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `${profile.name} — Portfolio` },
    { name: "description", content: profile.intro },
    { property: "og:title", content: `${profile.name} — Portfolio` },
    { property: "og:description", content: profile.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

const nav = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"],
  ["projects", "Projects"], ["education", "Education"], ["contact", "Contact"],
] as const;

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-medium uppercase tracking-widest text-primary">{kicker}</p>
      <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
    </div>
  );
}

const card = "rounded-xl border border-border bg-card/70 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50";

function Index() {
  const [open, setOpen] = useState(false);
  const p = profile;
  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#home" className="font-display text-lg font-bold">{p.name}<span className="text-primary">.</span></a>
          <ul className="hidden gap-7 md:flex">
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground transition hover:text-foreground">{label}</a></li>
            ))}
          </ul>
          <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && (
          <ul className="border-t border-border bg-background px-5 py-3 md:hidden">
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-muted-foreground hover:text-foreground">{label}</a></li>
            ))}
          </ul>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section id="home" className="flex min-h-screen flex-col justify-center pt-16">
          <div className="animate-fade-up max-w-3xl">
            <p className="mb-4 inline-flex rounded-full border border-primary/40 bg-accent/40 px-4 py-1 text-sm text-accent-foreground">{p.interest}</p>
            <h1 className="font-display text-5xl font-bold leading-tight sm:text-7xl">Hi, I'm <span className="text-primary">{p.name}</span></h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{p.intro}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90">View Projects <ArrowRight size={18} /></a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium transition hover:border-primary hover:text-primary">Contact Me</a>
            </div>
          </div>
        </section>

        <section id="about" className="py-24">
          <Heading kicker="About me" title="Who I am" />
          <div className="grid gap-6 md:grid-cols-3">
            {[[GraduationCap, "Education", p.about.education], [Sparkles, "Interests", p.about.interests], [Target, "Career goal", p.about.careerGoal]].map(([Icon, t, d]) => {
              const I = Icon as typeof Target;
              return (
                <div key={t as string} className={card}>
                  <I className="mb-4 text-primary" />
                  <h3 className="font-display text-xl font-semibold">{t as string}</h3>
                  <p className="mt-2 text-muted-foreground">{d as string}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="skills" className="py-24">
          <Heading kicker="Skills" title="What I work with" />
          <div className="grid gap-6 md:grid-cols-2">
            {([["Technical skills", p.skills.technical], ["Personal skills", p.skills.personal]] as const).map(([t, list]) => (
              <div key={t} className={card}>
                <h3 className="mb-5 font-display text-xl font-semibold">{t}</h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((s, i) => <span key={i} className="rounded-md border border-primary/30 bg-accent/40 px-3 py-1.5 text-sm text-accent-foreground">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-24">
          <Heading kicker="Projects" title="Project ideas" />
          <div className="grid gap-6 md:grid-cols-2">
            {p.projects.map((pr, i) => (
              <article key={i} className={`${card} flex flex-col`}>
                <p className="mb-3 text-sm font-medium text-primary">Suggested project · Not yet completed</p>
                <h3 className="font-display text-xl font-semibold">{pr.name}</h3>
                <p className="mt-3 flex-1 text-muted-foreground">{pr.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {pr.tech.map((t, j) => <span key={j} className="rounded bg-secondary px-2 py-1 text-xs text-secondary-foreground">{t}</span>)}
                </div>
                {pr.link && <a href={pr.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">GitHub / Demo <ExternalLink size={14} /></a>}
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="py-24">
          <Heading kicker="Education" title="Academic background" />
          <article aria-label="Education profile" className="rounded-lg border border-border border-t-2 border-t-primary bg-card/70 p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-accent/40 text-primary">
                <GraduationCap size={28} aria-hidden="true" />
              </div>
              <dl className="grid min-w-0 flex-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                <div className="min-w-0">
                  <dt className="mb-2 text-sm text-muted-foreground">College</dt>
                  <dd className="font-display text-2xl font-semibold">{p.education.university}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="mb-2 text-sm text-muted-foreground">Course</dt>
                  <dd className="font-display text-xl font-semibold text-primary">{p.education.degree}</dd>
                </div>
                <div className="min-w-0 border-t border-border pt-5">
                  <dt className="mb-2 text-sm text-muted-foreground">Student</dt>
                  <dd className="font-medium">{p.name}</dd>
                </div>
                <div className="min-w-0 border-t border-border pt-5">
                  <dt className="mb-2 text-sm text-muted-foreground">Section</dt>
                  <dd className="font-medium">{p.education.section}</dd>
                </div>
              </dl>
            </div>
          </article>
        </section>

        <section id="contact" className="py-24">
          <Heading kicker="Contact" title="Let's connect" />
          <div className="grid gap-6 sm:grid-cols-3">
            {[[Mail, "Email", p.contact.email, `mailto:${p.contact.email}`], [Linkedin, "LinkedIn", "View profile", p.contact.linkedin], [Github, "GitHub", "View repositories", p.contact.github]].map(([Icon, t, label, href]) => {
              const I = Icon as typeof Mail;
              return (
                <a key={t as string} href={href as string} target="_blank" rel="noreferrer" className={`${card} block`}>
                  <I className="mb-4 text-primary" />
                  <h3 className="font-display text-lg font-semibold">{t as string}</h3>
                  <p className="mt-1 break-all text-sm text-muted-foreground">{label as string}</p>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {p.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href={`mailto:${p.contact.email}`} aria-label="Email" className="hover:text-primary"><Mail size={18} /></a>
            <a href={p.contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" className="hover:text-primary"><Linkedin size={18} /></a>
            <a href={p.contact.github} aria-label="GitHub" target="_blank" rel="noreferrer" className="hover:text-primary"><Github size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
