import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Mail,
  Terminal,
  Lock,
  Activity,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactSection } from "@/components/ContactSection";
import {
  PROFILE,
  CREDENTIALS,
  SKILL_GROUPS,
  PROJECTS,
  SECURITY_PILLARS,
  SERVICES,
} from "@/data/portfolio";

const PILLAR_ICONS = [Lock, ShieldCheck, Activity];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#fafafb] text-slate-900">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {PROFILE.availability}
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Hi, I&apos;m {PROFILE.name} — a{" "}
                <span className="text-emerald-700">Security-First</span>{" "}
                Full-Stack Web Developer.
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                {PROFILE.tagline} Backed by a{" "}
                <strong className="font-semibold text-slate-900">
                  Cybersecurity degree
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-slate-900">
                  TryHackMe SOC Level 1
                </strong>{" "}
                training, I ship production applications with clean
                authentication, hardened APIs, and rock-solid databases.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  View Featured Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition-all duration-150 hover:-translate-y-0.5 hover:bg-emerald-100"
                >
                  Hire Me on Fiverr
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact Me
                </a>
              </div>
            </div>

            {/* Credentials strip */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.title}
                  className="rounded-xl border border-slate-200 bg-[#fafafb] p-4"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {cred.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {cred.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Selected Engineering Work
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  Featured Full-Stack Projects
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Three production-oriented systems demonstrating end-to-end
                  frontend, backend, database design, and real security controls.
                </p>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-slate-900"
              >
                View all on GitHub
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Technical Stack */}
        <section
          id="skills"
          className="scroll-mt-20 border-y border-slate-200/80 bg-white py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Core Capabilities
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Technical Stack &amp; Security Toolkit
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Modern TypeScript &amp; Python full-stack engineering paired with
                hands-on cybersecurity training.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-slate-200 bg-[#fafafb] p-6"
                >
                  <div className="flex items-center gap-2">
                    <Terminal
                      className="h-4 w-4 text-emerald-700"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-semibold text-slate-900">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security-First Edge */}
        <section id="security" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Why Hire a Security-Minded Engineer
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Built to Ship Fast — Without Security Shortcuts
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Most web apps treat security as an afterthought. My Cybersecurity
                background and TryHackMe SOC Level 1 training ensure security is
                baked into every endpoint and database table from day one.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SECURITY_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Freelance &amp; Contract Services
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  How I Can Help Your Team Today
                </h2>
              </div>
              <a
                href={PROFILE.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                View Fiverr Profile
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-[#fafafb] p-6"
                >
                  <span className="font-mono text-xs font-medium text-emerald-700">
                    {service.priceHint}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. Built with Next.js,
            TypeScript &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              Fiverr
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-slate-900">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
