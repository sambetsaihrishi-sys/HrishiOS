"use client";

import { motion } from "motion/react";

import {
  Database,
  BrainCircuit,
  Server,
  Monitor,
  Cloud,
  Workflow,
  ArrowDown,
} from "lucide-react";

const ecosystem = [
  {
    icon: Monitor,
    title: "Presentation Layer",
    technologies: "React · Next.js · Tailwind CSS",
    color: "text-cyan-400",
  },
  {
    icon: Server,
    title: "Application Layer",
    technologies: "FastAPI · Node.js · REST APIs",
    color: "text-emerald-400",
  },
  {
    icon: BrainCircuit,
    title: "Intelligence Layer",
    technologies: "LLMs · Machine Learning · NLP",
    color: "text-violet-400",
  },
  {
    icon: Workflow,
    title: "Orchestration Layer",
    technologies: "LangChain · RAG · AI Agents",
    color: "text-indigo-400",
  },
  {
    icon: Database,
    title: "Data Layer",
    technologies: "PostgreSQL · MongoDB · SQLite",
    color: "text-blue-400",
  },
  {
    icon: Cloud,
    title: "Infrastructure Layer",
    technologies: "Docker · CI/CD · Cloud",
    color: "text-orange-400",
  },
];

export default function TechEcosystem() {
  return (
    <section className="relative overflow-hidden bg-[#050509] py-24">
      <div className="grid-background pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 font-mono text-sm tracking-widest text-indigo-400">
            SYSTEM ARCHITECTURE
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Full-Stack{" "}
            <span className="gradient-text">
              AI Engineering.
            </span>
          </h2>

          <p className="mt-5 text-slate-400">
            How my technology ecosystem connects across
            different application layers.
          </p>
        </div>

        <div className="glass-card mx-auto max-w-3xl p-5 md:p-10">
          {ecosystem.map((layer, index) => {
            const Icon = layer.icon;

            return (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-indigo-500/40"
                >
                  <div
                    className={`rounded-xl bg-white/5 p-4 ${layer.color}`}
                  >
                    <Icon size={28} />
                  </div>

                  <div className="flex-1">
                    <p className="mb-1 font-mono text-xs text-slate-500">
                      LAYER 0{index + 1}
                    </p>

                    <h3 className="text-lg font-semibold">
                      {layer.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {layer.technologies}
                    </p>
                  </div>
                </motion.div>

                {index < ecosystem.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown
                      size={20}
                      className="text-indigo-500"
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}