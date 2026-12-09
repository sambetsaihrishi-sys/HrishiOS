import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowDown,
  CheckCircle2,
  ExternalLink,
  GitFork,
} from "lucide-react";

import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.id === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | HrishiOS`,
    description: project.description,
  };
}

async function ProjectContent({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.id === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-[#050509] pb-24 pt-32">
      <div className="grid-background pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Back button */}

        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </Link>

        {/* Project heading */}

        <p
          className="mb-5 font-mono text-sm uppercase tracking-widest"
          style={{ color: project.color }}
        >
          {project.category}
        </p>

        <h1 className="gradient-text text-5xl font-bold tracking-tight md:text-7xl">
          {project.title}
        </h1>

        <h2 className="mt-5 text-xl text-slate-300 md:text-2xl">
          {project.subtitle}
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Project links */}

        <div className="mt-8 flex flex-wrap gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white"
            >
              <GitFork size={18} />
              Source Code
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-white"
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
          )}
        </div>

        {/* Problem and solution */}

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="glass-card p-8">
            <p className="mb-4 font-mono text-sm text-red-400">
              01 / THE PROBLEM
            </p>

            <p className="leading-relaxed text-slate-300">
              {project.problem}
            </p>
          </div>

          <div className="glass-card p-8">
            <p className="mb-4 font-mono text-sm text-emerald-400">
              02 / THE SOLUTION
            </p>

            <p className="leading-relaxed text-slate-300">
              {project.solution}
            </p>
          </div>
        </div>

        {/* System architecture */}

        <section className="mt-20">
          <h2 className="mb-3 text-3xl font-bold">
            System{" "}
            <span className="gradient-text">
              Architecture
            </span>
          </h2>

          <p className="mb-8 text-slate-400">
            High-level application workflow.
          </p>

          <div className="glass-card p-6 md:p-10">
            {project.architecture.map((layer, index) => (
              <div key={layer.title}>
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                  <p className="mb-2 font-mono text-xs text-indigo-400">
                    STAGE 0{index + 1}
                  </p>

                  <h3 className="text-xl font-semibold">
                    {layer.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {layer.description}
                  </p>
                </div>

                {index <
                  project.architecture.length - 1 && (
                  <div className="flex justify-center py-3">
                    <ArrowDown
                      size={22}
                      className="text-indigo-400"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Features */}

        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-bold">
            Core{" "}
            <span className="gradient-text">
              Features
            </span>
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="glass-card flex items-center gap-4 p-5"
              >
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-emerald-400"
                />

                <p className="text-sm text-slate-300">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology stack */}

        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-bold">
            Technology{" "}
            <span className="gradient-text">
              Stack
            </span>
          </h2>

          <div className="glass-card flex flex-wrap gap-3 p-8">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-5 py-3 font-mono text-sm text-indigo-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
function ProjectLoading() {
  return (
    <main className="relative min-h-screen bg-[#050509] pb-24 pt-32">
      <div className="mx-auto max-w-5xl animate-pulse px-6">
        <div className="mb-10 h-5 w-36 rounded bg-white/10" />

        <div className="mb-5 h-4 w-32 rounded bg-indigo-500/20" />

        <div className="mb-6 h-16 w-3/4 rounded-xl bg-white/10" />

        <div className="mb-8 h-6 w-1/2 rounded bg-white/5" />

        <div className="space-y-3">
          <div className="h-4 w-full rounded bg-white/5" />

          <div className="h-4 w-5/6 rounded bg-white/5" />

          <div className="h-4 w-2/3 rounded bg-white/5" />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="glass-card h-48" />

          <div className="glass-card h-48" />
        </div>

        <div className="glass-card mt-16 h-96" />
      </div>
    </main>
  );
}

export default function ProjectPage({
  params,
}: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}