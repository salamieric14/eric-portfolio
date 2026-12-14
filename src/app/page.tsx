import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Mail,
  Terminal,
  Lock,
  Activity,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactSection } from "@/components/ContactSection";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AppleBentoCard,
} from "@/components/MotionPrimitives";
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
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <Navbar />

      <main>
        {/* Apple Keynote Hero */}
        <section className="relative overflow-hidden pb-24 pt-16 sm:pb-28 sm:pt-24">
          {/* Ultra-restrained ambient Apple aurora */}
          <div
            aria-hidden="true"
            className="animate-ambient pointer-events-none absolute left-1/2 top-[-120px] -z-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#0071e3]/15 via-emerald-400/12 to-indigo-400/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <FadeIn delay={0.04} y={14}>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#1d1d1f] shadow-[0_1px_3px_rgba(0,0,0,0.04)] backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {PROFILE.availability}
                </div>
              </FadeIn>

              <FadeIn delay={0.12} y={20}>
                <h1 className="apple-display mt-7 text-4xl font-semibold tracking-tight text-[#1d1d1f] sm:text-6xl lg:text-[68px] lg:leading-[1.06]">
                  Full-Stack Engineering.
                  <span className="block bg-gradient-to-r from-[#1d1d1f] via-[#0071e3] to-emerald-600 bg-clip-text text-transparent">
                    Security Built In.
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.2} y={20}>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#6e6e73] sm:text-xl sm:leading-relaxed">
                  Hi, I&apos;m <strong className="font-semibold text-[#1d1d1f]">{PROFILE.name}</strong> — I build fast, scalable web applications with{" "}
                  <strong className="font-semibold text-[#1d1d1f]">
                    React, Next.js, TypeScript, Node.js &amp; Python
                  </strong>
                  , backed by a{" "}
                  <strong className="font-semibold text-[#1d1d1f]">
                    Cybersecurity degree
                  </strong>{" "}
                  and{" "}
                  <strong className="font-semibold text-[#1d1d1f]">
                    TryHackMe SOC Level 1
                  </strong>
                  .
                </p>
              </FadeIn>

              <FadeIn delay={0.28} y={18}>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#333336] active:scale-[0.98]"
                  >
                    Explore Projects
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0077ed] active:scale-[0.98]"
                  >
                    Hire Me on Fiverr
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-black/[0.1] bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#1d1d1f] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4 text-[#6e6e73]" aria-hidden="true" />
                    Get in Touch
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Apple Bento Credentials Strip */}
            <StaggerContainer
              className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              stagger={0.07}
            >
              {CREDENTIALS.map((cred) => (
                <StaggerItem key={cred.title}>
                  <AppleBentoCard className="h-full p-5">
                    <div className="flex items-center gap-2">
                      <Sparkles
                        className="h-4 w-4 text-[#0071e3]"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-semibold text-[#1d1d1f]">
                        {cred.title}
                      </p>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#6e6e73]">
                      {cred.detail}
                    </p>
                  </AppleBentoCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                    Selected Engineering Work
                  </span>
                  <h2 className="apple-display mt-2 text-3xl font-semibold text-[#1d1d1f] sm:text-5xl">
                    Featured Projects.
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#6e6e73]">
                    Three flagship systems engineered end-to-end — toggle
                    between{" "}
                    <span className="font-medium text-[#1d1d1f]">
                      Key Features
                    </span>{" "}
                    and{" "}
                    <span className="font-medium text-emerald-700">
                      Security Controls
                    </span>{" "}
                    on each card.
                  </p>
                </div>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-2 text-xs font-semibold text-[#1d1d1f] shadow-sm transition-all hover:bg-[#fbfbfd]"
                >
                  View GitHub Profile
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </FadeIn>

            <StaggerContainer
              className="mt-12 grid gap-7 lg:grid-cols-3"
              stagger={0.1}
            >
              {PROJECTS.map((project) => (
                <StaggerItem key={project.id} className="flex">
                  <ProjectCard project={project} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Technical Stack Bento */}
        <section id="skills" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                  Core Capabilities
                </span>
                <h2 className="apple-display mt-2 text-3xl font-semibold text-[#1d1d1f] sm:text-5xl">
                  Built on a modern stack.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#6e6e73]">
                  Production TypeScript, React, Node.js, and Python engineering
                  paired with hands-on cybersecurity &amp; SOC analysis.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer
              className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              stagger={0.08}
            >
              {SKILL_GROUPS.map((group) => (
                <StaggerItem key={group.title}>
                  <AppleBentoCard className="h-full p-6">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f5f5f7] text-[#0071e3]">
                        <Terminal className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-semibold text-[#1d1d1f]">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-[#424245]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </AppleBentoCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Security-First Edge */}
        <section id="security" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                  Security-First Advantage
                </span>
                <h2 className="apple-display mt-2 text-3xl font-semibold text-[#1d1d1f] sm:text-5xl">
                  Fast to ship. Hard to break.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#6e6e73]">
                  My Cybersecurity graduation and TryHackMe SOC Level 1 training
                  mean authentication, validation, and logging are designed in
                  from commit one.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer
              className="mt-12 grid gap-6 md:grid-cols-3"
              stagger={0.1}
            >
              {SECURITY_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <StaggerItem key={pillar.title}>
                    <AppleBentoCard className="h-full p-7">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="apple-display mt-5 text-xl font-semibold text-[#1d1d1f]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6e6e73]">
                        {pillar.description}
                      </p>
                    </AppleBentoCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                    Freelance &amp; Contract
                  </span>
                  <h2 className="apple-display mt-2 text-3xl font-semibold text-[#1d1d1f] sm:text-5xl">
                    How I can help today.
                  </h2>
                </div>
                <a
                  href={PROFILE.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#333336]"
                >
                  View Fiverr Profile
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </FadeIn>

            <StaggerContainer
              className="mt-12 grid gap-6 md:grid-cols-3"
              stagger={0.1}
            >
              {SERVICES.map((service) => (
                <StaggerItem key={service.title}>
                  <AppleBentoCard className="flex h-full flex-col p-7">
                    <span className="text-xs font-semibold text-[#0071e3]">
                      {service.priceHint}
                    </span>
                    <h3 className="apple-display mt-2 text-xl font-semibold text-[#1d1d1f]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6e6e73]">
                      {service.description}
                    </p>
                    <ul className="mt-6 flex-1 space-y-2.5 border-t border-black/[0.06] pt-5 text-sm text-[#424245]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </AppleBentoCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="border-t border-black/[0.06] bg-white/60 py-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#6e6e73] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. Crafted with
            Next.js, TypeScript &amp; Framer Motion.
          </p>
          <div className="flex items-center gap-6 font-medium">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1d1d1f]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1d1d1f]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1d1d1f]"
            >
              Fiverr
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-[#1d1d1f]"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
