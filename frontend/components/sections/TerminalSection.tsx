"use client";

import { motion } from "motion/react";

import {
  Terminal,
  Command,
  Keyboard,
  ShieldCheck,
} from "lucide-react";

import SectionHeading from "@/components/layout/SectionHeading";

import DeveloperTerminal from "@/components/terminal/DeveloperTerminal";

const terminalFeatures = [
  {
    icon: Terminal,
    title: "Command Interpreter",
    description: "Explore the portfolio through interactive commands.",
  },
  {
    icon: Keyboard,
    title: "Keyboard Navigation",
    description: "Access command history using arrow keys.",
  },
  {
    icon: Command,
    title: "Autocomplete",
    description: "Use Tab to complete supported commands.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Execution",
    description: "Simulated browser commands without system shell access.",
  },
];

export default function TerminalSection() {
  return (
    <section
      id="terminal"
      className="relative overflow-hidden bg-[#050509] py-28"
    >
      <div className="grid-background pointer-events-none absolute inset-0 opacity-20" />

      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-emerald-600/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          label="07 / Interactive Experience"
          title="Developer"
          highlight="Terminal."
          description="Explore my professional profile through an interactive command-line experience. Built for developers, curious minds and technical recruiters."
        />

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {terminalFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="glass-card p-5"
              >
                <Icon
                  size={26}
                  className="mb-4 text-emerald-400"
                />

                <h3 className="mb-2 font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-5xl"
        >
          <DeveloperTerminal />
        </motion.div>

        <p className="mt-6 text-center font-mono text-xs text-slate-500">
          Interactive browser-based terminal simulation.
          No operating system commands are executed.
        </p>
      </div>
    </section>
  );
}