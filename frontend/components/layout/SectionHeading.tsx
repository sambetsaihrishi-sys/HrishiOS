"use client";

import { motion } from "motion/react";

interface SectionHeadingProps {
  label: string;
  title: string;
  highlight: string;
  description?: string;
}

export default function SectionHeading({
  label,
  title,
  highlight,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <p className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-indigo-400">
        {label}
      </p>

      <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
        {title}{" "}
        <span className="gradient-text">{highlight}</span>
      </h2>

      {description && (
        <p className="mt-5 leading-relaxed text-slate-400 md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}