"use client";

import { motion } from "motion/react";

import {
  Mail,
  Phone,
  MapPin,
  GitFork,
  ArrowUpRight,
  Download,
  BriefcaseBusiness,
  MessageCircle,
} from "lucide-react";

import SectionHeading from "@/components/layout/SectionHeading";

const contactLinks = [
  {
    icon: Mail,
    title: "Email",
    value: "sambetsaihrishi@gmail.com",
    href: "mailto:sambetsaihrishi@gmail.com",
    color: "text-indigo-400",
    external: false,
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 93906 06403",
    href: "tel:+919390606403",
    color: "text-emerald-400",
    external: false,
  },
  {
    icon: BriefcaseBusiness,
    title: "LinkedIn",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/sai-hrishi-sambet-98005b309/",
    color: "text-blue-400",
    external: true,
  },
  {
    icon: GitFork,
    title: "GitHub",
    value: "sambetsaihrishi-sys",
    href: "https://github.com/sambetsaihrishi-sys",
    color: "text-violet-400",
    external: true,
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Secunderabad, India",
    href: null,
    color: "text-cyan-400",
    external: false,
  },
];

const careerInterests = [
  "AI Engineer",
  "Software Engineer",
  "Generative AI",
  "Backend Development",
  "AI Platform Engineering",
  "Forward Deployed Engineer",
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full min-w-0 overflow-hidden bg-[#08080d] py-20 md:py-28"
    >
      {/* Background effects */}

      <div className="grid-background pointer-events-none absolute inset-0 opacity-20" />

      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[150px]" />

      <div className="relative mx-auto w-full min-w-0 max-w-7xl px-5 sm:px-8">
        {/* Section heading */}

        <SectionHeading
          label="09 / Get In Touch"
          title="Let's Build"
          highlight="Something."
          description="Open to AI engineering, software development and collaborative engineering opportunities."
        />

        {/* Main contact layout */}

        <div className="grid w-full min-w-0 grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Professional contact introduction */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card relative min-w-0 overflow-hidden p-6 md:p-10"
          >
            {/* Background glow */}

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-[100px]" />

            <div className="relative">
              {/* Contact icon */}

              <div className="mb-6 inline-flex rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4 text-indigo-400">
                <MessageCircle size={30} />
              </div>

              {/* Availability status */}

              <div className="mb-5 flex items-center gap-2 text-sm text-emerald-400">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />

                Open to opportunities
              </div>

              {/* Contact heading */}

              <h3 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                Have an opportunity{" "}
                <span className="gradient-text">
                  in mind?
                </span>
              </h3>

              {/* Contact description */}

              <p className="mt-5 leading-relaxed text-slate-400">
                I am interested in building intelligent
                applications, solving challenging engineering
                problems and contributing to innovative
                products.
              </p>

              <p className="mt-4 leading-relaxed text-slate-400">
                Whether you are a recruiter, developer or
                someone interested in collaborating, feel
                free to connect with me.
              </p>

              {/* Career interests */}

              <div className="mt-8">
                <p className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-400">
                  Interested Opportunities
                </p>

                <div className="flex flex-wrap gap-2">
                  {careerInterests.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-3 py-2 text-xs text-indigo-300"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact action buttons */}

              <div className="mt-8 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
                {/* Email button */}

                <a
                  href="mailto:sambetsaihrishi@gmail.com"
                  className="glow-effect flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-medium text-white transition hover:bg-indigo-500"
                >
                  <Mail
                    size={18}
                    className="shrink-0"
                  />

                  Send an Email
                </a>

                {/* Phone button */}

                <a
                  href="tel:+919390606403"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-6 py-4 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20"
                >
                  <Phone
                    size={18}
                    className="shrink-0"
                  />

                  Call Me
                </a>

                {/* Resume download button */}

                <a
                  href="/resume/resume.pdf"
                  download="Sambet_Sai_Hrishi_Resume.pdf"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  <Download
                    size={18}
                    className="shrink-0"
                  />

                  Download Resume
                </a>
              </div>

              {/* Availability information */}

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="mt-0.5 shrink-0 text-indigo-400"
                  />

                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      Based in Secunderabad, India
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      Interested in opportunities to build
                      intelligent systems and contribute
                      to impactful engineering teams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact information cards */}

          <div className="grid w-full min-w-0 gap-4">
            {contactLinks.map((item, index) => {
              const Icon = item.icon;

              const content = (
                <>
                  {/* Contact icon */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition group-hover:bg-white/10 sm:h-14 sm:w-14 ${item.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  {/* Contact information */}

                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-sm text-slate-500">
                      {item.title}
                    </p>

                    <p className="break-words text-sm font-medium text-slate-200 [overflow-wrap:anywhere] sm:text-base">
                      {item.value}
                    </p>
                  </div>

                  {/* Action arrow */}

                  {item.href && (
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-400"
                    />
                  )}
                </>
              );

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="glass-card group w-full min-w-0 transition-colors hover:border-indigo-500/30"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.external
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={`${item.title}: ${item.value}`}
                      className="flex min-h-24 w-full min-w-0 items-center gap-4 rounded-[20px] p-5 md:p-6"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex min-h-24 w-full min-w-0 items-center gap-4 p-5 md:p-6">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom contact banner */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card relative mt-10 overflow-hidden p-6 text-center md:p-10"
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[100px]" />

          <div className="relative">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-400">
              Available for Opportunities
            </p>

            <h3 className="text-2xl font-bold text-white md:text-3xl">
              Great ideas begin with{" "}
              <span className="gradient-text">
                a conversation.
              </span>
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
              Interested in my work or looking for an AI
              engineer to join your team? I would be happy
              to connect and discuss how I can contribute.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="mailto:sambetsaihrishi@gmail.com"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-500"
              >
                <Mail size={17} />

                Get In Touch

                <ArrowUpRight size={16} />
              </a>

              <a
                href="tel:+919390606403"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-6 py-3 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20"
              >
                <Phone size={17} />

                +91 93906 06403
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}