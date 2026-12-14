"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ExternalLink,
  Github,
  Linkedin,
  ShieldCheck,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { APPLE_EASE } from "@/components/MotionPrimitives";

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Stack" },
  { href: "#security", label: "Security" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "apple-glass border-b border-black/[0.08] shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)]"
          : "bg-[#f5f5f7]/75 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-[#1d1d1f] transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d1d1f] text-xs font-semibold text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            E
          </span>
          <div className="leading-tight">
            <span className="flex items-center gap-1.5 text-sm font-semibold tracking-tight text-[#1d1d1f]">
              {PROFILE.name}
              <ShieldCheck
                className="h-3.5 w-3.5 text-emerald-600"
                aria-hidden="true"
              />
            </span>
            <span className="block text-[11px] font-medium text-[#6e6e73]">
              Full-Stack &amp; Security
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-black/[0.06] bg-white/70 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)] backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#424245] transition-colors duration-200 hover:bg-black/[0.05] hover:text-[#1d1d1f]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Eric's GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-[#424245] transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#1d1d1f]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Eric's LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-[#424245] transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#1d1d1f]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={PROFILE.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-2 text-[13px] font-medium text-white shadow-sm transition-colors hover:bg-[#0077ed]"
          >
            Hire on Fiverr
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/85 text-[#1d1d1f] md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="overflow-hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-2xl md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 px-4 py-4"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#1d1d1f] transition-colors hover:bg-black/[0.04]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t border-black/[0.06] pt-3">
                <a
                  href={PROFILE.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-2.5 text-sm font-medium text-white"
                >
                  Hire on Fiverr
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.08] text-[#1d1d1f]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.08] text-[#1d1d1f]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
