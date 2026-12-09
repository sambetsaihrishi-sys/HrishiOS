"use client";

import { motion } from "motion/react";
import {
  BrainCircuit,
  Code2,
  GraduationCap,
  MapPin,
  Workflow,
  Database,
  CalendarDays,
  Award,
} from "lucide-react";

import SectionHeading from "@/components/layout/SectionHeading";

const focusAreas = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Building practical AI applications using Generative AI, Large Language Models and Natural Language Processing.",
    color: "text-indigo-400",
  },
  {
    icon: Workflow,
    title: "Agentic AI & RAG",
    description:
      "Developing intelligent AI agents, retrieval-augmented generation systems and LLM-powered applications using LangChain.",
    color: "text-violet-400",
  },
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Developing reliable backend services, REST APIs and full-stack applications with strong programming fundamentals.",
    color: "text-cyan-400",
  },
  {
    icon: Database,
    title: "Data & Backend Systems",
    description:
      "Working with relational and NoSQL databases, data processing, API integration and maintainable backend architecture.",
    color: "text-emerald-400",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#08080d] py-28"
    >
      {/* Background glow effects */}

      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-600/5 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-600/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section heading */}

        <SectionHeading
          label="01 / Introduction"
          title="Beyond"
          highlight="The Code."
          description="A closer look at who I am, what I build, and the problems I enjoy solving."
        />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Professional introduction */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card p-8 md:p-10"
          >
            <div className="mb-6 inline-flex rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4 text-indigo-400">
              <Code2 size={30} />
            </div>

            <h3 className="mb-6 text-3xl font-bold leading-tight">
              Turning ideas into{" "}
              <span className="gradient-text">
                intelligent solutions.
              </span>
            </h3>

            {/* Professional summary */}

            <div className="space-y-5 leading-relaxed text-slate-400">
              <p>
                I&apos;m Sambet Sai Hrishi, a Computer Science
                and Artificial Intelligence graduate (2026)
                who enjoys building practical AI applications
                that solve real-world problems.
              </p>

              <p>
                I have hands-on experience with Python,
                Generative AI, Large Language Models,
                Retrieval-Augmented Generation, AI agents,
                FastAPI and REST APIs through academic
                projects and a web development internship.
              </p>

              <p>
                With strong foundations in object-oriented
                programming, data structures and algorithms,
                I bring a seeker mindset and a passion for
                continuous learning, problem-solving and
                experimentation.
              </p>
            </div>

            {/* Education and personal information */}

            <div className="mt-8 space-y-6 border-t border-white/10 pt-8">
              {/* Education */}

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">
                  <GraduationCap
                    className="text-indigo-400"
                    size={23}
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-500">
                    Education
                  </p>

                  <p className="font-medium text-slate-200">
                    B.Sc. Computer Science &amp; Artificial
                    Intelligence
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Loyola Academy, Secunderabad
                  </p>
                </div>
              </div>

              {/* Academic duration */}

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
                  <CalendarDays
                    className="text-violet-400"
                    size={22}
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-500">
                    Academic Duration
                  </p>

                  <p className="font-medium text-slate-200">
                    2023 – 2026
                  </p>
                </div>
              </div>

              {/* Academic performance */}

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                  <Award
                    className="text-emerald-400"
                    size={23}
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-500">
                    Academic Performance
                  </p>

                  <p className="text-lg font-semibold text-emerald-400">
                    90% Aggregate
                  </p>
                </div>
              </div>

              {/* Location */}

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10">
                  <MapPin
                    className="text-cyan-400"
                    size={22}
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-500">
                    Location
                  </p>

                  <p className="font-medium text-slate-200">
                    Secunderabad, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Engineering focus areas */}

          <div className="grid gap-5 sm:grid-cols-2">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -6 }}
                  className="glass-card group relative overflow-hidden p-6 transition-colors hover:border-indigo-500/30"
                >
                  {/* Hover glow */}

                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Focus area icon */}

                  <div
                    className={`mb-5 inline-flex rounded-xl border border-white/10 bg-white/5 p-3 ${area.color}`}
                  >
                    <Icon size={27} />
                  </div>

                  {/* Focus area title */}

                  <h3 className="mb-3 text-lg font-semibold text-white">
                    {area.title}
                  </h3>

                  {/* Focus area description */}

                  <p className="text-sm leading-relaxed text-slate-400">
                    {area.description}
                  </p>
                </motion.div>
              );
            })}

            {/* Engineering mindset card */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.4,
              }}
              className="glass-card relative overflow-hidden p-7 sm:col-span-2"
            >
              <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-500/10 blur-[80px]" />

              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-indigo-400">
                Engineering Mindset
              </p>

              <h3 className="mb-4 text-2xl font-bold">
                Learn. Build.{" "}
                <span className="gradient-text">
                  Improve.
                </span>
              </h3>

              <p className="leading-relaxed text-slate-400">
                I believe in continuous learning, practical
                experimentation and collaborative
                problem-solving. My goal is to turn technical
                knowledge into reliable software and
                meaningful AI solutions.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Problem Solving",
                  "Ownership",
                  "Collaboration",
                  "Continuous Learning",
                  "Agile",
                  "Seeker Mindset",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-3 py-1.5 font-mono text-xs text-indigo-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}