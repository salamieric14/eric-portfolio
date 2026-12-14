"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  ExternalLink,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { FadeIn } from "@/components/MotionPrimitives";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project / Role Inquiry from ${name || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="apple-card overflow-hidden rounded-[32px]">
            <div className="grid gap-0 lg:grid-cols-5">
              {/* Apple obsidian dark panel */}
              <div className="relative overflow-hidden bg-[#1d1d1f] p-8 text-white sm:p-10 lg:col-span-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#0071e3]/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl"
                />

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Open to Full-Time &amp; Freelance
                  </span>
                  <h2 className="apple-display mt-5 text-3xl font-semibold tracking-tight text-white">
                    Let&apos;s build something remarkable.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a1a6]">
                    Hiring a full-stack engineer or need a fast, secure SaaS
                    MVP, web app, or API? Reach out directly or hire me on
                    Fiverr.
                  </p>

                  <div className="mt-8 space-y-3">
                    <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-md">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Mail
                          className="h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-xs text-white/90">
                          {PROFILE.email}
                        </span>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </motion.button>
                    </div>

                    <motion.a
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      href={PROFILE.fiverr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-full bg-[#0071e3] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0077ed]"
                    >
                      <span>Hire me on Fiverr (@eric_mani)</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </motion.a>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        GitHub
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Apple-style form */}
              <div className="bg-white p-8 sm:p-10 lg:col-span-3">
                <h3 className="apple-display text-2xl font-semibold text-[#1d1d1f]">
                  Send a Quick Message
                </h3>
                <p className="mt-1.5 text-sm text-[#6e6e73]">
                  Share your project idea, tech stack, or role details — I reply
                  promptly.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#424245]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Founder"
                        className="mt-1.5 w-full rounded-2xl border border-black/[0.1] bg-[#f5f5f7]/70 px-4 py-3 text-sm text-[#1d1d1f] placeholder:text-[#86868b] transition-colors focus:border-[#0071e3] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#424245]"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-1.5 w-full rounded-2xl border border-black/[0.1] bg-[#f5f5f7]/70 px-4 py-3 text-sm text-[#1d1d1f] placeholder:text-[#86868b] transition-colors focus:border-[#0071e3] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#424245]"
                    >
                      Project or Role Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me what you're building or hiring for..."
                      className="mt-1.5 w-full rounded-2xl border border-black/[0.1] bg-[#f5f5f7]/70 px-4 py-3 text-sm text-[#1d1d1f] placeholder:text-[#86868b] transition-colors focus:border-[#0071e3] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#333336]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Open in Email App
                    </motion.button>
                    {submitted && (
                      <span className="text-xs font-medium text-emerald-700">
                        Draft opened — or email {PROFILE.email} directly.
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
