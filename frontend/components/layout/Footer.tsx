import Link from "next/link";

import {
  Terminal,
  GitFork,
  Mail,
  Phone,
  BriefcaseBusiness,
  ArrowUp,
  Download,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Certifications", href: "/#certifications" },
  { name: "GitHub", href: "/#github" },
  { name: "Terminal", href: "/#terminal" },
  { name: "AI Playground", href: "/#playground" },
  { name: "Contact", href: "/#contact" },
  { name: "Recruiter Mode", href: "/recruiter" },
];

const technologies = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Three.js",
  "Motion",
  "FastAPI",
  "Gemini",
  "Groq",
  "Qdrant",
];

export default function Footer() {
  return (
    <footer className="relative w-full min-w-0 overflow-hidden border-t border-white/10 bg-[#050509] pb-28 pt-16">
      {/* Background effects */}

      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-600/5 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-600/5 blur-[150px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Main footer layout */}

        <div className="grid min-w-0 gap-12 pb-12 md:grid-cols-3">
          {/* Brand and introduction */}

          <div className="min-w-0">
            <Link
              href="/#home"
              className="group mb-5 inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 transition group-hover:bg-indigo-500/20">
                <Terminal size={23} />
              </div>

              <span className="text-xl font-bold text-white">
                Hrishi
                <span className="text-indigo-400">
                  OS
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              An interactive AI engineering portfolio
              showcasing intelligent applications,
              software engineering, agentic AI systems
              and continuous learning.
            </p>

            {/* Social media links */}

            <div className="mt-6 flex flex-wrap gap-3">
              {/* GitHub */}

              <a
                href="https://github.com/sambetsaihrishi-sys"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-white"
              >
                <GitFork size={20} />
              </a>

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/sai-hrishi-sambet-98005b309/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
              >
                <BriefcaseBusiness size={20} />
              </a>

              {/* Email */}

              <a
                href="mailto:sambetsaihrishi@gmail.com"
                aria-label="Send an email"
                title="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-400"
              >
                <Mail size={20} />
              </a>

              {/* Phone */}

              <a
                href="tel:+919390606403"
                aria-label="Call Hrishi"
                title="Phone"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
              >
                <Phone size={20} />
              </a>

              {/* Resume download */}

              <a
                href="/resume/resume.pdf"
                download="Sambet_Sai_Hrishi_Resume.pdf"
                aria-label="Download resume"
                title="Download Resume"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-400"
              >
                <Download size={20} />
              </a>
            </div>

            {/* Direct contact information */}

            <div className="mt-6 space-y-4">
              <a
                href="mailto:sambetsaihrishi@gmail.com"
                className="flex min-w-0 items-center gap-3 text-sm text-slate-400 transition hover:text-indigo-400"
              >
                <Mail
                  size={16}
                  className="shrink-0 text-indigo-400"
                />

                <span className="min-w-0 [overflow-wrap:anywhere]">
                  sambetsaihrishi@gmail.com
                </span>
              </a>

              <a
                href="tel:+919390606403"
                className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-emerald-400"
              >
                <Phone
                  size={16}
                  className="shrink-0 text-emerald-400"
                />

                <span>+91 93906 06403</span>
              </a>

              <p className="text-sm text-slate-500">
                Secunderabad, Telangana, India
              </p>
            </div>
          </div>

          {/* Quick navigation */}

          <div className="min-w-0">
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Navigation
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-400 transition hover:text-indigo-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Portfolio technology stack */}

          <div className="min-w-0">
            <h3 className="mb-6 text-lg font-semibold text-white">
              Built With
            </h3>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-slate-400 transition hover:border-indigo-500/30 hover:text-indigo-300"
                >
                  {technology}
                </span>
              ))}
            </div>

            {/* Availability status */}

            <div className="mt-7 flex items-center gap-2 text-sm text-emerald-400">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              Open to opportunities
            </div>

            {/* Recruiter shortcut */}

            <Link
              href="/recruiter"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-5 py-3 text-sm font-medium text-indigo-300 transition hover:bg-indigo-500/20"
            >
              <BriefcaseBusiness
                size={17}
                className="shrink-0"
              />

              Recruiter Mode
            </Link>
          </div>
        </div>

        {/* Footer bottom */}

        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          {/* Copyright information */}

          <div className="min-w-0">
            <p className="text-sm text-slate-400">
              © 2026 Sambet Sai Hrishi. All rights reserved.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500">
              <span>HRISHIOS</span>

              <span className="text-slate-700">/</span>

              <span>VERSION 1.0</span>

              <span className="text-slate-700">/</span>

              <span>ENGINEERED WITH CURIOSITY</span>
            </div>
          </div>

          {/* Back to top */}

          <Link
            href="/#home"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-400 transition hover:border-indigo-500/30 hover:text-white"
          >
            Back to Top

            <ArrowUp size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}