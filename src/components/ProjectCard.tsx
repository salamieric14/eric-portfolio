"use client";

import { useState } from "react";
import {
  Shield,
  Layers,
  ExternalLink,
  Github,
  CheckCircle2,
  Lock,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

const ACCENT_MAP = {
  emerald: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    headerBg: "from-emerald-50/80 via-white to-slate-50",
    dot: "bg-emerald-500",
    bar: "bg-emerald-600",
  },
  indigo: {
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    headerBg: "from-indigo-50/80 via-white to-slate-50",
    dot: "bg-indigo-500",
    bar: "bg-indigo-600",
  },
  amber: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    headerBg: "from-amber-50/80 via-white to-slate-50",
    dot: "bg-amber-500",
    bar: "bg-amber-600",
  },
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [tab, setTab] = useState<"architecture" | "security">("architecture");
  const accent = ACCENT_MAP[project.accent];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_10px_30px_-10px_rgba(15,23,42,0.12)]">
      {/* Crisp architectural preview strip */}
      <div
        className={`border-b border-slate-200/80 bg-gradient-to-br ${accent.headerBg} px-6 py-5`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${accent.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
            {project.category}
          </span>
          <span className="rounded-md border border-slate-200 bg-white/90 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600">
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-600">
          {project.subtitle}
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-slate-200/80 bg-white/90 px-3 py-2"
            >
              <span className="block text-[11px] font-medium text-slate-500">
                {metric.label}
              </span>
              <span className="mt-0.5 block font-mono text-xs font-semibold text-slate-900">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-slate-600">
          {project.summary}
        </p>

        {/* Interactive toggle: Engineering vs Security Controls */}
        <div className="mt-5">
          <div
            role="tablist"
            aria-label={`${project.title} details`}
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "architecture"}
              onClick={() => setTab("architecture")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                tab === "architecture"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Key Features
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "security"}
              onClick={() => setTab("security")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                tab === "security"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Security Controls
            </button>
          </div>

          <ul className="mt-3.5 space-y-2 text-sm text-slate-700">
            {(tab === "architecture"
              ? project.highlights
              : project.securityControls
            ).map((point) => (
              <li key={point} className="flex items-start gap-2">
                {tab === "architecture" ? (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                ) : (
                  <Lock
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                )}
                <span className="leading-snug">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack badges */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer links */}
        <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Source Code
          </a>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Request Walkthrough
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
