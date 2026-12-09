"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  Award,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Building2,
  ExternalLink,
  Download,
  FileText,
  GraduationCap,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import SectionHeading from "@/components/layout/SectionHeading";

import {
  certifications,
  type Certification,
} from "@/data/certifications";

export default function Certifications() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const [selectedCertificate, setSelectedCertificate] =
    useState<Certification | null>(null);

  const categories = [
    "All",
    ...new Set(
      certifications.map(
        (certificate) => certificate.category
      )
    ),
  ];

  const filteredCertifications = certifications.filter(
    (certificate) =>
      activeCategory === "All" ||
      certificate.category === activeCategory
  );

  const stats = [
    {
      icon: Award,
      value: certifications.length,
      label: "Certifications",
      color: "text-indigo-400",
    },
    {
      icon: Building2,
      value: new Set(
        certifications.map(
          (certificate) => certificate.issuer
        )
      ).size,
      label: "Issuing Organizations",
      color: "text-cyan-400",
    },
    {
      icon: BrainCircuit,
      value: certifications.filter(
        (certificate) =>
          certificate.category ===
          "Artificial Intelligence"
      ).length,
      label: "AI Certifications",
      color: "text-violet-400",
    },
    {
      icon: BookOpen,
      value: categories.length - 1,
      label: "Learning Domains",
      color: "text-emerald-400",
    },
  ];

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#050509] py-28"
    >
      {/* Background effects */}

      <div className="grid-background pointer-events-none absolute inset-0 opacity-20" />

      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section heading */}

        <SectionHeading
          label="05 / Continuous Learning"
          title="Certifications &"
          highlight="Credentials."
          description="Professional learning and technical certifications supporting my journey in artificial intelligence and software engineering."
        />

        {/* Certification statistics */}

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

                <p className="text-4xl font-bold text-white">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Category filters */}

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={
                activeCategory === category
              }
              onClick={() =>
                setActiveCategory(category)
              }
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

        {/* Certification cards */}

        <motion.div
          layout
          className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCertifications.map(
              (certificate, index) => (
                <motion.article
                  layout
                  key={certificate.id}
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                  }}
                  whileHover={{ y: -6 }}
                  className="glass-card group relative flex flex-col overflow-hidden p-7 transition-colors hover:border-indigo-500/40"
                >
                  {/* Hover glow */}

                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-20"
                    style={{
                      backgroundColor:
                        certificate.color,
                    }}
                  />

                  {/* Issuer information */}

                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border font-mono text-xl font-bold"
                      style={{
                        color: certificate.color,
                        borderColor:
                          `${certificate.color}40`,
                        backgroundColor:
                          `${certificate.color}15`,
                      }}
                    >
                      {certificate.abbreviation}
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-300">
                      <Award size={14} />
                      Certificate
                    </div>
                  </div>

                  {/* Category */}

                  <p
                    className="mb-3 font-mono text-xs uppercase tracking-widest"
                    style={{
                      color: certificate.color,
                    }}
                  >
                    {certificate.category}
                  </p>

                  {/* Certification title */}

                  <h3 className="text-2xl font-bold leading-tight text-white">
                    {certificate.title}
                  </h3>

                  {/* Issuer */}

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                    <Building2 size={16} />

                    {certificate.issuer}
                  </div>

                  {/* Description */}

                  <p className="mt-5 text-sm leading-relaxed text-slate-400">
                    {certificate.description}
                  </p>

                  {/* Related skills */}

                  <div className="mb-8 mt-6 flex flex-wrap gap-2">
                    {certificate.skills.map(
                      (skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>

                  {/* Actions */}

                  <div className="mt-auto flex flex-wrap gap-3 border-t border-white/10 pt-6">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedCertificate(
                          certificate
                        )
                      }
                      className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-500"
                    >
                      View Details
                      <ArrowUpRight size={16} />
                    </button>

                    {certificate.credentialUrl && (
                      <a
                        href={
                          certificate.credentialUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10"
                      >
                        <ExternalLink size={16} />
                        Verify
                      </a>
                    )}
                  </div>
                </motion.article>
              )
            )}
          </AnimatePresence>
        </motion.div>

        {/* Continuous learning banner */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card relative mt-14 overflow-hidden p-8 md:p-10"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-[100px]" />

          <div className="relative flex flex-wrap items-center gap-6">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
              <GraduationCap size={38} />
            </div>

            <div className="flex-1">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-indigo-400">
                Lifelong Learning
              </p>

              <h3 className="text-2xl font-bold md:text-3xl">
                Learning Never{" "}
                <span className="gradient-text">
                  Stops.
                </span>
              </h3>

              <p className="mt-3 max-w-3xl leading-relaxed text-slate-400">
                Continuously exploring emerging AI
                technologies, engineering practices
                and intelligent systems through
                practical projects and structured
                learning.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certificate details modal */}

      <Dialog
        open={selectedCertificate !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCertificate(null);
          }
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-[#0c0c14] text-white sm:max-w-2xl">
          {selectedCertificate && (
            <>
              <DialogHeader>
                <div
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border font-mono text-xl font-bold"
                  style={{
                    color:
                      selectedCertificate.color,
                    borderColor:
                      `${selectedCertificate.color}40`,
                    backgroundColor:
                      `${selectedCertificate.color}15`,
                  }}
                >
                  {selectedCertificate.abbreviation}
                </div>

                <DialogTitle className="text-2xl font-bold">
                  {selectedCertificate.title}
                </DialogTitle>

                <DialogDescription className="text-slate-400">
                  Issued by{" "}
                  {selectedCertificate.issuer}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Description */}

                <div>
                  <h4 className="mb-3 font-semibold text-white">
                    Overview
                  </h4>

                  <p className="text-sm leading-relaxed text-slate-400">
                    {
                      selectedCertificate.description
                    }
                  </p>
                </div>

                {/* Related skills */}

                <div>
                  <h4 className="mb-3 font-semibold text-white">
                    Related Skills
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {selectedCertificate.skills.map(
                      (skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-3 py-2 font-mono text-xs text-indigo-300"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Credential ID */}

                {selectedCertificate.credentialId && (
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="mb-2 text-xs text-slate-400">
                      Credential ID
                    </p>

                    <p className="break-all font-mono text-sm">
                      {
                        selectedCertificate.credentialId
                      }
                    </p>
                  </div>
                )}

                {/* Certificate preview */}

                {selectedCertificate.certificateUrl ? (
                  <div className="overflow-hidden rounded-xl border border-white/10">
                    <iframe
                      src={
                        selectedCertificate.certificateUrl
                      }
                      title={`${selectedCertificate.title} certificate`}
                      className="h-[420px] w-full"
                    />
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/10 bg-white/5 p-8 text-center">
                    <FileText
                      size={36}
                      className="mx-auto mb-4 text-slate-500"
                    />

                    <p className="font-medium text-slate-300">
                      Certificate Preview
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      Certificate file not currently
                      attached.
                    </p>
                  </div>
                )}

                {/* Modal actions */}

                <div className="flex flex-wrap gap-3">
                  {selectedCertificate.credentialUrl && (
                    <a
                      href={
                        selectedCertificate.credentialUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm text-white transition hover:bg-indigo-500"
                    >
                      <ExternalLink size={17} />
                      Verify Credential
                    </a>
                  )}

                  {selectedCertificate.certificateUrl && (
                    <a
                      href={
                        selectedCertificate.certificateUrl
                      }
                      download
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
                    >
                      <Download size={17} />
                      Download Certificate
                    </a>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}