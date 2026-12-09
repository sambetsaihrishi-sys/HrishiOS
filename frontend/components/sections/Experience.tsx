"use client";

import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import SectionHeading from "@/components/layout/SectionHeading";

const experience = [
  {
    company: "Zidio Development",
    role: "Web Development Intern",
    duration: "August 2026 – November 2026 | Remote",
    type: "Internship",
    description:
      "Contributed to backend development, REST API implementation, automated testing and collaborative software engineering in an Agile environment.",
    achievements: [
      "Developed and maintained Python-based backend features and REST APIs using FastAPI for web applications.",
      "Used Git and GitHub for version control and GitHub Actions to run automated tests.",
      "Troubleshot and fixed backend bugs with the team and wrote clear technical documentation.",
      "Collaborated in an Agile team, turning feature requirements into clean, working, tested code.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Automated Testing",
      "Agile",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#050509] py-28"
    >
      <div className="grid-background pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          label="02 / Career"
          title="Professional"
          highlight="Experience."
          description="Applying engineering knowledge to real-world products and business challenges."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-indigo-500 via-violet-500/40 to-transparent" />

          {experience.map((item, index) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              className="relative pb-10 pl-16"
            >
              <div className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/40 bg-[#111122] text-indigo-400">
                <BriefcaseBusiness size={20} />
              </div>

              <div className="glass-card p-6 transition-colors hover:border-indigo-500/30 md:p-10">
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 font-mono text-sm text-indigo-400">
                      {item.company}
                    </p>

                    <h3 className="text-2xl font-bold md:text-3xl">
                      {item.role}
                    </h3>
                  </div>

                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs text-emerald-400">
                    {item.type}
                  </span>
                </div>

                <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">
                  <CalendarDays size={16} />
                  {item.duration}
                </div>

                <p className="mb-8 leading-relaxed text-slate-300">
                  {item.description}
                </p>

                <h4 className="mb-5 font-semibold">
                  Key Contributions
                </h4>

                <div className="space-y-4">
                  {item.achievements.map((achievement) => (
                    <div
                      key={achievement}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-emerald-400"
                      />

                      <p className="text-sm leading-relaxed text-slate-400">
                        {achievement}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}