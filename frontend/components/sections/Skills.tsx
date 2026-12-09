"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  Layers,
  BrainCircuit,
  Code2,
  Workflow,
  Search,
} from "lucide-react";

import SectionHeading from "@/components/layout/SectionHeading";

import {
  skills,
  categories,
} from "@/data/skills";

export default function Skills() {
  const [activeCategory, setActiveCategory] =
    useState<string>("All");

  const [search, setSearch] = useState("");

  const filteredSkills = skills.filter((skill) => {
    const categoryMatch =
      activeCategory === "All" ||
      skill.category === activeCategory;

    const query = search.toLowerCase().trim();

    const searchMatch =
      skill.name.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query) ||
      skill.category.toLowerCase().includes(query);

    return categoryMatch && searchMatch;
  });

  const stats = [
    {
      icon: Layers,
      value: skills.length,
      label: "Technologies",
      color: "text-indigo-400",
    },
    {
      icon: BrainCircuit,
      value: skills.filter(
        (skill) => skill.category === "AI & ML"
      ).length,
      label: "AI & ML Skills",
      color: "text-violet-400",
    },
    {
      icon: Code2,
      value: categories.length - 1,
      label: "Technical Domains",
      color: "text-cyan-400",
    },
    {
      icon: Workflow,
      value: skills.filter(
        (skill) =>
          skill.category === "AI Infrastructure"
      ).length,
      label: "AI Infrastructure Topics",
      color: "text-emerald-400",
    },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#08080d] py-28"
    >
      {/* Background effects */}

      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          label="03 / Technical Arsenal"
          title="Engineering"
          highlight="Ecosystem."
          description="The technologies, frameworks and engineering concepts I work with and continue to explore."
        />

        {/* Statistics dashboard */}

        <div className="mb-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="glass-card p-6"
              >
                <Icon
                  size={26}
                  className={`mb-5 ${stat.color}`}
                />

                <p className="text-4xl font-bold">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Search and category filters */}

        <div className="glass-card mb-8 p-5 md:p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">
                Technology Explorer
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Filter technologies by engineering domain
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search technologies..."
                aria-label="Search technologies"
                className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white"
                    : "border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Result count */}

        <div
          aria-live="polite"
          className="mb-6 font-mono text-sm text-slate-500"
        >
          DISPLAYING{" "}
          <span className="text-indigo-400">
            {filteredSkills.length}
          </span>{" "}
          TECHNOLOGIES
        </div>

        {/* Interactive technology grid */}

        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.article
                layout
                key={skill.name}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                }}
                transition={{
                  duration: 0.25,
                }}
                whileHover={{
                  y: -5,
                }}
                className="glass-card group relative overflow-hidden p-6 transition-colors hover:border-indigo-500/40"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-20"
                  style={{
                    backgroundColor: skill.color,
                  }}
                />

                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border font-mono text-lg font-bold"
                  style={{
                    color: skill.color,
                    backgroundColor: `${skill.color}15`,
                    borderColor: `${skill.color}35`,
                  }}
                >
                  {skill.abbreviation}
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {skill.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-400">
                  {skill.description}
                </p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <span className="font-mono text-xs text-indigo-400">
                    {skill.category}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}

        {filteredSkills.length === 0 && (
          <div className="glass-card py-16 text-center">
            <Search
              size={35}
              className="mx-auto mb-4 text-slate-500"
            />

            <h3 className="text-xl font-semibold">
              No technologies found
            </h3>

            <p className="mt-2 text-slate-400">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-6 rounded-lg bg-indigo-600 px-5 py-3 text-sm text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}