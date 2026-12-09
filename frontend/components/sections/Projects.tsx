"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";

import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers,
  Sparkles,
  GitFork,
} from "lucide-react";

import SectionHeading from "@/components/layout/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === "All" ||
      project.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#08080d] py-28"
    >
      <div className="grid-background pointer-events-none absolute inset-0 opacity-30" />

      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          label="04 / Selected Work"
          title="Featured"
          highlight="Projects."
          description="A collection of intelligent applications and engineering solutions built to address real-world problems."
        />

        {/* Project filters */}

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-5 py-3 text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-indigo-600 text-white"
                  : "border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project cards */}

        <motion.div
          layout
          className="grid gap-8 lg:grid-cols-2"
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{ y: -6 }}
              className="glass-card group flex flex-col overflow-hidden transition-colors hover:border-indigo-500/30"
            >
              {/* Project visual */}

              <div className="relative flex h-64 items-center justify-center overflow-hidden border-b border-white/10 bg-[#0c0c16]">
                <div className="grid-background absolute inset-0 opacity-50" />

                <div
                  className="absolute h-56 w-56 rounded-full opacity-20 blur-[90px]"
                  style={{
                    backgroundColor: project.color,
                  }}
                />

                <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-xs text-slate-300">
                  PROJECT 0{projects.indexOf(project) + 1}
                </span>

                {project.featured && (
                  <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-300">
                    <Sparkles size={13} />
                    Featured
                  </div>
                )}

                <motion.div
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                  }}
                  className="relative flex h-24 w-24 items-center justify-center rounded-3xl border"
                  style={{
                    borderColor: `${project.color}40`,
                    backgroundColor: `${project.color}15`,
                    color: project.color,
                  }}
                >
                  {project.id === "incidentpilot-ai" ? (
                    <Layers size={48} />
                  ) : (
                    <Code2 size={48} />
                  )}
                </motion.div>
              </div>

              {/* Project information */}

              <div className="flex flex-1 flex-col p-7 md:p-8">
                <p
                  className="mb-3 font-mono text-xs uppercase tracking-widest"
                  style={{ color: project.color }}
                >
                  {project.category}
                </p>

                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-indigo-300">
                  {project.subtitle}
                </p>

                <p className="mt-5 leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {/* Key features */}

                <div className="mt-7">
                  <p className="mb-4 text-sm font-semibold text-slate-200">
                    Key Capabilities
                  </p>

                  <div className="space-y-3">
                    {project.features
                      .slice(0, 4)
                      .map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-3"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: project.color,
                            }}
                          />

                          <p className="text-sm text-slate-400">
                            {feature}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Technology badges */}

                <div className="mb-8 mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project actions */}

                <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <Link
                    href={`/projects/${project.id}`}
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-500"
                  >
                    Case Study
                    <ArrowUpRight size={16} />
                  </Link>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 hover:bg-white/10"
                    >
                      <GitFork size={16} />
                      Code
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 hover:bg-white/10"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* GitHub profile button */}

        <div className="mt-14 text-center">
          <a
            href="https://github.com/sambetsaihrishi-sys"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-7 py-4 font-medium text-slate-300 transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-white"
          >
            <GitFork size={20} />
            Explore All GitHub Projects
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}