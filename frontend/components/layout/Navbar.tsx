"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  Menu,
  X,
  Download,
  Terminal,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const primaryLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

const allLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Certifications", href: "/#certifications" },
  { name: "GitHub", href: "/#github" },
  { name: "Developer Terminal", href: "/#terminal" },
  { name: "AI Playground", href: "/#playground" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-[#050509]/95 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 md:h-20"
      >
        {/* Brand */}

        <Link
          href="/#home"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
            <Terminal size={21} />
          </div>

          <span className="text-xl font-bold text-white">
            Hrishi
            <span className="text-indigo-400">
              OS
            </span>
          </span>
        </Link>

        {/* Desktop primary navigation */}

        <div className="hidden items-center gap-6 xl:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-slate-400 transition hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Main actions */}

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/recruiter"
            onClick={() => setMenuOpen(false)}
            className="hidden items-center gap-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-3 text-sm font-medium text-indigo-300 transition hover:bg-indigo-500/20 md:flex"
          >
            <BriefcaseBusiness size={17} />

            Recruiter Mode
          </Link>

          <a
            href="/resume/resume.pdf"
            download
            className="hidden items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-500 md:flex"
          >
            <Download size={17} />

            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="portfolio-menu"
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-white transition hover:bg-white/5"
          >
            {menuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>
      </nav>

      {/* Expandable navigation */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="portfolio-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-[#0a0a12]"
          >
            <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {allLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="flex min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-indigo-300"
                  >
                    {link.name}

                    <ArrowUpRight
                      size={16}
                      className="shrink-0"
                    />
                  </Link>
                ))}
              </div>

              <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                <Link
                  href="/recruiter"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-5 py-3 text-indigo-300"
                >
                  <BriefcaseBusiness size={18} />

                  Recruiter Mode
                </Link>

                <a
                  href="/resume/resume.pdf"
                  download
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white"
                >
                  <Download size={18} />

                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}