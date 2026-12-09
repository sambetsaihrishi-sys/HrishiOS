import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Mail,
  Phone,
  GraduationCap,
  BriefcaseBusiness,
  GitFork,
  MapPin,
  CheckCircle,
} from "lucide-react";

import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";

export const metadata: Metadata = {
  title: "Recruiter Profile | Sambet Sai Hrishi",
  description:
    "Quick professional overview of Sambet Sai Hrishi, including AI engineering projects, experience, qualifications and contact information.",
};

const coreSkills = [
  "Python",
  "SQL",
  "JavaScript",
  "Java",
  "Generative AI",
  "LLMs",
  "RAG",
  "AI Agents",
  "LangChain",
  "FastAPI",
  "REST APIs",
  "PostgreSQL",
  "MongoDB",
  "Git",
  "Docker",
];

export default function RecruiterPage() {
  return (
    <main className="min-h-screen w-full min-w-0 bg-[#050509] pb-20 pt-28">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={18} />

          Full Portfolio
        </Link>

        {/* Professional introduction */}

        <div className="glass-card min-w-0 p-6 md:p-10">
          <div className="mb-5 flex items-center gap-2 text-sm text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />

            Open to opportunities
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Sambet Sai{" "}
            <span className="gradient-text">
              Hrishi
            </span>
          </h1>

          <h2 className="mt-4 text-xl text-slate-300">
            AI Engineer &amp; Software Developer
          </h2>

          <p className="mt-5 leading-relaxed text-slate-400">
            Computer Science and Artificial Intelligence
            graduate with hands-on experience in Python,
            Generative AI, LLM-powered applications,
            retrieval-augmented generation, AI agents
            and backend engineering.
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
            <MapPin size={18} />

            Secunderabad, India
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="/resume/resume.pdf"
              download
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-500"
            >
              <Download size={18} />

              Download Resume
            </a>

            <a
              href="mailto:sambetsaihrishi@gmail.com"
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-white hover:bg-white/10"
            >
              <Mail size={18} />

              Email
            </a>

            <a
              href="tel:+919390606403"
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-6 py-3 text-emerald-400"
            >
              <Phone size={18} />

              Call Me
            </a>
          </div>
        </div>

        {/* Experience and education */}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="glass-card min-w-0 p-6">
            <BriefcaseBusiness
              size={27}
              className="mb-5 text-indigo-400"
            />

            <h3 className="text-xl font-bold">
              Professional Experience
            </h3>

            <p className="mt-4 font-semibold">
              Web Development Intern
            </p>

            <p className="mt-2 text-indigo-300">
              Zidio Development
            </p>

            <p className="mt-2 text-sm text-slate-400">
              August 2026 – November 2026
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Backend development, FastAPI REST services,
              automated testing, debugging and collaborative
              software development.
            </p>
          </div>

          <div className="glass-card min-w-0 p-6">
            <GraduationCap
              size={28}
              className="mb-5 text-violet-400"
            />

            <h3 className="text-xl font-bold">
              Education
            </h3>

            <p className="mt-4 font-semibold">
              B.Sc. Computer Science &amp; Artificial
              Intelligence
            </p>

            <p className="mt-2 text-indigo-300">
              Loyola Academy
            </p>

            <p className="mt-2 text-sm text-slate-400">
              2023 – 2026
            </p>

            <p className="mt-4 text-2xl font-bold text-emerald-400">
              90% Aggregate
            </p>
          </div>
        </div>

        {/* Technical skills */}

        <section className="glass-card mt-6 p-6 md:p-8">
          <h2 className="mb-6 text-2xl font-bold">
            Core Technical Skills
          </h2>

          <div className="flex flex-wrap gap-2">
            {coreSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Featured projects */}

        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold">
            Featured AI Projects
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.id}
                className="glass-card flex min-w-0 flex-col p-6"
              >
                <p className="mb-3 text-xs text-indigo-400">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mb-6 mt-5 space-y-3">
                  {project.features
                    .slice(0, 4)
                    .map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle
                          size={17}
                          className="mt-0.5 shrink-0 text-emerald-400"
                        />

                        <p className="text-sm text-slate-400">
                          {feature}
                        </p>
                      </div>
                    ))}
                </div>

                <Link
                  href={`/projects/${project.id}`}
                  className="mt-auto inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300"
                >
                  View Case Study

                  <ArrowUpRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Certifications */}

        <section className="glass-card mt-10 p-6 md:p-8">
          <h2 className="mb-6 text-2xl font-bold">
            Certifications
          </h2>

          <div className="space-y-4">
            {certifications.map((certificate) => (
              <div
                key={certificate.id}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <p className="font-medium">
                  {certificate.title}
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  {certificate.issuer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact details */}

        <section className="glass-card mt-10 p-6 md:p-8">
          <h2 className="mb-6 text-2xl font-bold">
            Contact Information
          </h2>

          <div className="space-y-5">
            <a
              href="mailto:sambetsaihrishi@gmail.com"
              className="flex items-center gap-3 text-sm text-slate-300 hover:text-indigo-400"
            >
              <Mail size={20} className="shrink-0" />

              <span className="[overflow-wrap:anywhere]">
                sambetsaihrishi@gmail.com
              </span>
            </a>

            <a
              href="tel:+919390606403"
              className="flex items-center gap-3 text-sm text-slate-300 hover:text-emerald-400"
            >
              <Phone size={20} className="shrink-0" />

              +91 93906 06403
            </a>

            <a
              href="https://github.com/sambetsaihrishi-sys"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-slate-300 hover:text-indigo-400"
            >
              <GitFork size={20} className="shrink-0" />

              GitHub Profile
            </a>

            <a
              href="https://www.linkedin.com/in/sai-hrishi-sambet-98005b309/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-slate-300 hover:text-indigo-400"
            >
              <BriefcaseBusiness
                size={20}
                className="shrink-0"
              />

              LinkedIn Profile
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}