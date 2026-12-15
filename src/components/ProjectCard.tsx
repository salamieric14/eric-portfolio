"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Layers,
  ExternalLink,
  Github,
  CheckCircle2,
  Lock,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { APPLE_EASE } from "@/components/MotionPrimitives";

const ACCENT_MAP = {
  emerald: {
    badge: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    headerBg: "from-emerald-50/90 via-[#fbfbfd] to-[#f5f5f7]",
    dot: "bg-emerald-500",
    domain: "sentinelgate.app",
  },
  indigo: {
    badge: "bg-[#0071e3]/10 text-[#0071e3] border-[#0071e3]/20",
    headerBg: "from-blue-50/90 via-[#fbfbfd] to-[#f5f5f7]",
    dot: "bg-[#0071e3]",
    domain: "bookflow.app",
  },
  amber: {
    badge: "bg-amber-500/10 text-amber-800 border-amber-500/20",
    headerBg: "from-amber-50/90 via-[#fbfbfd] to-[#f5f5f7]",
    dot: "bg-amber-500",
    domain: "pulsesoc.sec",
  },
  violet: {
    badge: "bg-violet-500/10 text-violet-700 border-violet-500/20",
    headerBg: "from-violet-50/90 via-[#fbfbfd] to-[#f5f5f7]",
    dot: "bg-violet-500",
    domain: "docflow-ai.app",
  },
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [tab, setTab] = useState<"architecture" | "security">("architecture");
  const accent = ACCENT_MAP[project.accent];

  return (
    <motion.article
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 26 } }}
      className="apple-card group flex flex-col overflow-hidden rounded-[28px] transition-shadow duration-300"
    >
      {/* macOS-inspired window header */}
      <div
        className={`border-b border-black/[0.06] bg-gradient-to-br ${accent.headerBg} px-6 pb-6 pt-4`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90 ring-1 ring-black/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90 ring-1 ring-black/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90 ring-1 ring-black/10" />
          </div>
          <span className="rounded-full border border-black/[0.06] bg-white/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#6e6e73] backdrop-blur-sm">
            {project.domain ?? accent.domain}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${accent.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
            {project.category}
          </span>
          <span className="text-[11px] font-medium text-[#6e6e73]">
            {project.status}
          </span>
        </div>

        <h3 className="apple-display mt-3.5 text-2xl font-semibold text-[#1d1d1f]">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#6e6e73]">
          {project.subtitle}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-black/[0.05] bg-white/85 px-3 py-2.5 backdrop-blur-sm"
            >
              <span className="block text-[10px] font-medium uppercase tracking-wide text-[#86868b]">
                {metric.label}
              </span>
              <span className="mt-0.5 block font-mono text-xs font-semibold text-[#1d1d1f]">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[14px] leading-relaxed text-[#424245]">
          {project.summary}
        </p>

        {/* Native iOS-style Segmented Control with shared layoutId */}
        <div className="mt-5">
          <div
            role="tablist"
            aria-label={`${project.title} details`}
            className="relative grid grid-cols-2 rounded-full bg-[#e8e8ed]/80 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "architecture"}
              onClick={() => setTab("architecture")}
              className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                tab === "architecture"
                  ? "text-[#1d1d1f]"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              {tab === "architecture" && (
                <motion.span
                  layoutId={`segmented-${project.id}`}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                />
              )}
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Key Features
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "security"}
              onClick={() => setTab("security")}
              className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                tab === "security"
                  ? "text-emerald-700"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              {tab === "security" && (
                <motion.span
                  layoutId={`segmented-${project.id}`}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                />
              )}
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Security Controls
            </button>
          </div>

          <div className="mt-4 min-h-[120px]">
            <AnimatePresence mode="wait">
              <motion.ul
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: APPLE_EASE }}
                className="space-y-2.5 text-[13.5px] text-[#1d1d1f]"
              >
                {(tab === "architecture"
                  ? project.highlights
                  : project.securityControls
                ).map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    {tab === "architecture" ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0071e3]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Lock
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                    )}
                    <span className="leading-snug text-[#424245]">{point}</span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>

        {/* Stack pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-[#f5f5f7] px-2.5 py-1 text-[11px] font-medium text-[#424245] ring-1 ring-black/[0.04]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer action pills */}
        <div className="mt-6 flex items-center gap-2.5 border-t border-black/[0.06] pt-4">
          <motion.a
            whileTap={{ scale: 0.97 }}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-3.5 py-2 text-xs font-semibold text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Source Code
          </motion.a>
          {project.liveUrl ? (
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1d1d1f] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#333336]"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.a>
          ) : (
            <motion.a
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1d1d1f] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#333336]"
            >
              Request Walkthrough
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
