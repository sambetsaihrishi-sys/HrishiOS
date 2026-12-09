"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Mail,
} from "lucide-react";

const NeuralNetwork = dynamic(
  () => import("@/components/three/NeuralNetwork"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-indigo-500/20 border-t-indigo-500" />
      </div>
    ),
  }
);

const technologies = [
  "Python",
  "Generative AI",
  "LLMs",
  "RAG",
  "AI Agents",
  "FastAPI",
  "LangChain",
];

const focusAreas = [
  {
    icon: Cpu,
    title: "AI Engineering",
    label: "Focus",
    color: "text-indigo-400",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    label: "Architecture",
    color: "text-cyan-400",
  },
  {
    icon: Sparkles,
    title: "Generative AI",
    label: "Innovation",
    color: "text-violet-400",
  },
];

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative w-full min-w-0 overflow-hidden bg-[#050509] pb-16 pt-28 lg:flex lg:min-h-screen lg:items-center lg:pt-32"
    >
      {/* Background grid */}

      <div className="grid-background pointer-events-none absolute inset-0" />

      {/* Background glow effects */}

      <div className="pointer-events-none absolute left-0 top-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[120px] md:h-[500px] md:w-[500px]" />

      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-violet-600/15 blur-[120px] md:h-[500px] md:w-[500px]" />

      {/* Main hero layout */}

      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">

        {/* Professional introduction */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
          }}
          className="w-full min-w-0"
        >
          {/* Availability badge */}

          <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400 sm:text-sm">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>

            Open to opportunities
          </div>

          {/* Introduction label */}

          <p className="mb-4 font-mono text-xs tracking-widest text-indigo-400 sm:text-sm">
            HELLO WORLD, I AM
          </p>

          {/* Name */}

          <h1 className="text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-[1.12] tracking-tight text-white">
            Sambet Sai

            <br />

            <span className="gradient-text">
              Hrishi.
            </span>
          </h1>

          {/* Professional title */}

          <h2 className="mt-6 text-lg font-medium leading-relaxed text-slate-300 sm:text-xl md:text-2xl">
            AI Engineer &amp; Software Developer
          </h2>

          {/* Professional description */}

          <p className="mt-5 w-full max-w-xl whitespace-normal break-words text-base leading-relaxed text-slate-400 md:text-lg">
            Building practical AI applications, intelligent
            agents, retrieval-augmented generation systems
            and reliable backend services that solve
            real-world problems.
          </p>

          {/* Technology badges */}

          <div className="mt-7 flex w-full min-w-0 flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-300"
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Primary action buttons */}

          <div className="mt-8 grid w-full min-w-0 grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap">

            {/* Explore projects */}

            <Link
              href="/#projects"
              className="glow-effect flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-4 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              Explore My Work

              <ArrowUpRight
                size={17}
                className="shrink-0"
              />
            </Link>

            {/* GitHub profile */}

            <a
              href="https://github.com/sambetsaihrishi-sys"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-white transition hover:border-indigo-500/30 hover:bg-white/10"
            >
              <Code2
                size={18}
                className="shrink-0"
              />

              GitHub
            </a>

            {/* Contact section */}

            <Link
              href="/#contact"
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-5 py-4 text-sm font-medium text-indigo-300 transition hover:bg-indigo-500/20"
            >
              <Mail
                size={18}
                className="shrink-0"
              />

              Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Interactive 3D neural network */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, scale: 0.95 }
          }
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
          }}
          className="relative mx-auto w-full min-w-0 max-w-[550px] overflow-hidden"
        >
          {/* Responsive 3D canvas */}

          <div className="relative h-[300px] w-full min-w-0 sm:h-[400px] lg:h-[550px]">
            <NeuralNetwork />
          </div>

          {/* Desktop floating information card 1 */}

          <div className="glass-card pointer-events-none absolute left-0 top-8 hidden items-center gap-3 px-4 py-3 lg:flex">
            <Cpu
              size={22}
              className="shrink-0 text-indigo-400"
            />

            <div>
              <p className="text-xs text-slate-400">
                Focus
              </p>

              <p className="text-sm font-semibold text-white">
                AI Engineering
              </p>
            </div>
          </div>

          {/* Desktop floating information card 2 */}

          <div className="glass-card pointer-events-none absolute right-0 top-1/3 hidden items-center gap-3 px-4 py-3 lg:flex">
            <Layers
              size={22}
              className="shrink-0 text-cyan-400"
            />

            <div>
              <p className="text-xs text-slate-400">
                Architecture
              </p>

              <p className="text-sm font-semibold text-white">
                Scalable Systems
              </p>
            </div>
          </div>

          {/* Desktop floating information card 3 */}

          <div className="glass-card pointer-events-none absolute bottom-8 left-4 hidden items-center gap-3 px-4 py-3 lg:flex">
            <Sparkles
              size={22}
              className="shrink-0 text-violet-400"
            />

            <div>
              <p className="text-xs text-slate-400">
                Innovation
              </p>

              <p className="text-sm font-semibold text-white">
                Generative AI
              </p>
            </div>
          </div>

          {/* Mobile and tablet information cards */}

          <div className="mt-3 grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
            {focusAreas.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="glass-card flex min-w-0 items-center gap-3 p-4"
                >
                  <Icon
                    size={22}
                    className={`shrink-0 ${item.color}`}
                  />

                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">
                      {item.label}
                    </p>

                    <p className="mt-1 break-words text-xs font-medium text-slate-300">
                      {item.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Desktop scroll indicator */}

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { y: [0, 8, 0] }
        }
        transition={{
          duration: 2,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <Link
          href="/#about"
          aria-label="Scroll to About section"
          className="flex h-11 w-11 items-center justify-center rounded-full text-slate-500 transition hover:text-indigo-400"
        >
          <ArrowDown size={22} />
        </Link>
      </motion.div>
    </section>
  );
}