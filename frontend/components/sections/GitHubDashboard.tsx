"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { motion } from "motion/react";

import {
  GitFork,
  Star,
  Users,
  BookOpen,
  Code2,
  RefreshCw,
  ExternalLink,
  Activity,
  AlertCircle,
  Loader2,
  Clock,
  GitBranch,
  CalendarDays,
} from "lucide-react";

import SectionHeading from "@/components/layout/SectionHeading";

/* ==========================================
   TYPES
========================================== */

interface GitHubProfile {
  login?: string;
  name?: string;
  avatar_url?: string;
  html_url?: string;
  bio?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
}

interface GitHubRepository {
  id?: number;
  name: string;
  description?: string | null;
  html_url?: string;
  url?: string;
  language?: string | null;
  stargazers_count?: number;
  stars?: number;
  forks_count?: number;
  forks?: number;
  updated_at?: string;
  updatedAt?: string;
}

interface GitHubStats {
  totalRepositories?: number;
  publicRepos?: number;
  totalRepos?: number;
  totalStars?: number;
  stars?: number;
  totalForks?: number;
  forks?: number;
  followers?: number;
  following?: number;
  totalContributions?: number;
}

interface GitHubDashboardData {
  profile?: GitHubProfile;
  user?: GitHubProfile;
  stats?: GitHubStats;
  repositories?: GitHubRepository[];
  repos?: GitHubRepository[];
  topRepositories?: GitHubRepository[];
  languages?:
    | Record<string, number>
    | {
        name: string;
        count?: number;
        percentage?: number;
      }[];
  updatedAt?: string;
  lastUpdated?: string;
}

/* ==========================================
   CONFIGURATION
========================================== */

const GITHUB_USERNAME =
  "sambetsaihrishi-sys";

const REFRESH_INTERVAL =
  10 * 60 * 1000;

const languageColors: Record<string, string> = {
  Python: "#3776AB",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  Java: "#ED8B00",
  HTML: "#E34F26",
  CSS: "#563D7C",
  C: "#555555",
  "C++": "#00599C",
  SQL: "#336791",
  Shell: "#89E051",
  Dockerfile: "#2496ED",
  "Jupyter Notebook": "#F37626",
};

/* ==========================================
   HELPER FUNCTIONS
========================================== */

function formatNumber(value: number | undefined) {
  if (value === undefined) {
    return "—";
  }

  return new Intl.NumberFormat("en-IN").format(
    value
  );
}

function formatDate(value?: string) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function GitHubDashboard() {
  const [data, setData] =
    useState<GitHubDashboardData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [lastUpdated, setLastUpdated] =
    useState<string | null>(null);

  /* ==========================================
     FETCH GITHUB DATA
  ========================================== */

  const loadGitHub = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const response = await fetch(
          "/api/github",
          {
            cache: "no-store",
            signal,
          }
        );

        if (!response.ok) {
          throw new Error(
            `GitHub API returned ${response.status}`
          );
        }

        const result: GitHubDashboardData =
          await response.json();

        if (signal?.aborted) return;

        setData(result);

        setLastUpdated(
          result.updatedAt ||
            result.lastUpdated ||
            new Date().toISOString()
        );

        setError("");
      } catch {
        if (signal?.aborted) return;

        setError(
          "GitHub information is temporarily unavailable. Please try refreshing or visit my GitHub profile directly."
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    []
  );

  /* ==========================================
     INITIAL LOAD AND AUTOMATIC REFRESH
  ========================================== */

useEffect(() => {
  const controller = new AbortController();

  const fetchData = () => {
    if (!controller.signal.aborted) {
      void loadGitHub(controller.signal);
    }
  };

  // Schedule the initial GitHub request.
  const initialTimeout = window.setTimeout(
    fetchData,
    0
  );

  // Automatically refresh GitHub data.
  const interval = window.setInterval(
    fetchData,
    REFRESH_INTERVAL
  );

  // Clean up requests and timers on unmount.
  return () => {
    controller.abort();

    window.clearTimeout(initialTimeout);

    window.clearInterval(interval);
  };
}, [loadGitHub]);

  /* ==========================================
     MANUAL REFRESH
  ========================================== */

  function refreshGitHub() {
    if (refreshing || loading) return;

    setRefreshing(true);
    setError("");

    void loadGitHub();
  }

  /* ==========================================
     NORMALIZE API DATA
  ========================================== */

  const profile =
    data?.profile || data?.user;

  const repositories =
    data?.repositories ||
    data?.repos ||
    data?.topRepositories ||
    [];

  const stats = data?.stats;

  const totalRepositories =
    stats?.totalRepositories ??
    stats?.totalRepos ??
    stats?.publicRepos ??
    profile?.public_repos;

  const totalStars =
    stats?.totalStars ??
    stats?.stars;

  const totalForks =
    stats?.totalForks ??
    stats?.forks;

  const followers =
    stats?.followers ??
    profile?.followers;

  const statistics = [
    {
      icon: BookOpen,
      title: "Repositories",
      value: totalRepositories,
      color: "text-indigo-400",
      background:
        "bg-indigo-500/10 border-indigo-500/20",
    },
    {
      icon: Star,
      title: "Total Stars",
      value: totalStars,
      color: "text-yellow-400",
      background:
        "bg-yellow-500/10 border-yellow-500/20",
    },
    {
      icon: GitFork,
      title: "Total Forks",
      value: totalForks,
      color: "text-cyan-400",
      background:
        "bg-cyan-500/10 border-cyan-500/20",
    },
    {
      icon: Users,
      title: "Followers",
      value: followers,
      color: "text-emerald-400",
      background:
        "bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  /* ==========================================
     LANGUAGE DISTRIBUTION
  ========================================== */

  const rawLanguages = data?.languages;

  const languageEntries =
    rawLanguages
      ? Array.isArray(rawLanguages)
        ? rawLanguages.map((language) => ({
            name: language.name,
            count:
              language.count ??
              language.percentage ??
              0,
          }))
        : Object.entries(rawLanguages).map(
            ([name, count]) => ({
              name,
              count,
            })
          )
      : [];

  const totalLanguageCount =
    languageEntries.reduce(
      (total, language) =>
        total + language.count,
      0
    );

  const languages = languageEntries
    .filter((language) => language.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
    .map((language) => ({
      ...language,

      percentage:
        totalLanguageCount > 0
          ? (language.count /
              totalLanguageCount) *
            100
          : 0,

      color:
        languageColors[language.name] ||
        "#818cf8",
    }));

  /* ==========================================
     USER INTERFACE
  ========================================== */

  return (
    <section
      id="github"
      className="relative w-full min-w-0 overflow-hidden bg-[#050509] py-20 md:py-28"
    >
      {/* Background effects */}

      <div className="grid-background pointer-events-none absolute inset-0 opacity-20" />

      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[150px]" />

      <div className="relative mx-auto w-full min-w-0 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="06 / Open Source Activity"
          title="GitHub"
          highlight="Dashboard."
          description="Explore my public repositories, development activity and technology ecosystem through live GitHub data."
        />

        {/* Dashboard toolbar */}

        <div className="glass-card mb-8 flex min-w-0 flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center md:p-6">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
              <GitFork size={26} />
            </div>

            <div className="min-w-0">
              <h3 className="font-semibold text-white">
                GitHub Developer Profile
              </h3>

              <p className="mt-1 text-sm text-slate-400 [overflow-wrap:anywhere]">
                @{GITHUB_USERNAME}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={refreshGitHub}
              disabled={loading || refreshing}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={
                  refreshing || loading
                    ? "animate-spin"
                    : ""
                }
              />

              {refreshing
                ? "Refreshing..."
                : "Refresh"}
            </button>

            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              View GitHub

              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Initial loading state */}

        {loading && (
          <div
            role="status"
            className="glass-card flex min-h-64 flex-col items-center justify-center gap-4 p-8"
          >
            <Loader2
              size={36}
              className="animate-spin text-indigo-400"
            />

            <p className="text-center text-sm text-slate-400">
              Connecting to GitHub...
            </p>
          </div>
        )}

        {/* Error state */}

        {!loading && error && (
          <div
            role="alert"
            className="glass-card mb-8 p-6 md:p-8"
          >
            <div className="flex items-start gap-4">
              <AlertCircle
                size={26}
                className="shrink-0 text-yellow-400"
              />

              <div className="min-w-0">
                <h3 className="font-semibold text-white">
                  GitHub Data Unavailable
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {error}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={refreshGitHub}
                    disabled={refreshing}
                    className="rounded-lg bg-indigo-600 px-5 py-3 text-sm text-white transition hover:bg-indigo-500 disabled:opacity-50"
                  >
                    Try Again
                  </button>

                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 px-5 py-3 text-sm text-slate-300 hover:bg-white/5"
                  >
                    Open GitHub Profile
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard content */}

        {!loading && data && (
          <div className="space-y-8">
            {/* Statistics */}

            <div className="grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-4 md:gap-5">
              {statistics.map(
                (statistic, index) => {
                  const Icon = statistic.icon;

                  return (
                    <motion.div
                      key={statistic.title}
                      initial={{
                        opacity: 0,
                        y: 15,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.06,
                      }}
                      className="glass-card min-w-0 p-4 md:p-6"
                    >
                      <div
                        className={`mb-5 inline-flex rounded-xl border p-3 ${statistic.background}`}
                      >
                        <Icon
                          size={24}
                          className={statistic.color}
                        />
                      </div>

                      <p className="break-words text-2xl font-bold text-white md:text-4xl">
                        {formatNumber(
                          statistic.value
                        )}
                      </p>

                      <p className="mt-2 text-xs text-slate-400 md:text-sm">
                        {statistic.title}
                      </p>
                    </motion.div>
                  );
                }
              )}
            </div>

            {/* Contributions */}

            {typeof stats?.totalContributions ===
              "number" && (
              <div className="glass-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3">
                    <Activity
                      size={27}
                      className="text-emerald-400"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      GitHub Contributions
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      Contributions reported by
                      the connected GitHub API.
                    </p>
                  </div>
                </div>

                <p className="text-3xl font-bold text-emerald-400">
                  {formatNumber(
                    stats.totalContributions
                  )}
                </p>
              </div>
            )}

            {/* Language distribution */}

            {languages.length > 0 && (
              <div className="glass-card min-w-0 p-5 md:p-8">
                <div className="mb-7 flex items-center gap-3">
                  <Code2
                    size={26}
                    className="text-indigo-400"
                  />

                  <h3 className="text-xl font-bold text-white">
                    Technology Distribution
                  </h3>
                </div>

                {/* Language color bar */}

                <div className="mb-8 flex h-4 w-full overflow-hidden rounded-full bg-white/5">
                  {languages.map((language) => (
                    <div
                      key={language.name}
                      title={`${language.name}: ${language.percentage.toFixed(
                        1
                      )}%`}
                      style={{
                        width: `${language.percentage}%`,
                        backgroundColor:
                          language.color,
                      }}
                    />
                  ))}
                </div>

                {/* Language details */}

                <div className="grid gap-5 sm:grid-cols-2">
                  {languages.map((language) => (
                    <div
                      key={language.name}
                      className="min-w-0"
                    >
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className="h-3 w-3 shrink-0 rounded-full"
                            style={{
                              backgroundColor:
                                language.color,
                            }}
                          />

                          <span className="break-words text-sm text-slate-300">
                            {language.name}
                          </span>
                        </div>

                        <span className="shrink-0 font-mono text-xs text-slate-400">
                          {language.percentage.toFixed(
                            1
                          )}
                          %
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${language.percentage}%`,
                            backgroundColor:
                              language.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Repository cards */}

            <div className="glass-card min-w-0 p-5 md:p-8">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <BookOpen
                    size={25}
                    className="text-indigo-400"
                  />

                  <h3 className="text-xl font-bold text-white">
                    Public Repositories
                  </h3>
                </div>

                <a
                  href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-indigo-400 transition hover:text-indigo-300"
                >
                  View All

                  <ExternalLink size={16} />
                </a>
              </div>

              {repositories.length === 0 ? (
                <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
                  <p className="text-sm text-slate-400">
                    Repository details are currently
                    unavailable.
                  </p>

                  <a
                    href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm text-indigo-400"
                  >
                    Browse repositories on GitHub
                  </a>
                </div>
              ) : (
                <div className="grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {repositories
                    .slice(0, 6)
                    .map(
                      (repository, index) => (
                        <motion.article
                          key={
                            repository.id ||
                            repository.name
                          }
                          initial={{
                            opacity: 0,
                            y: 15,
                          }}
                          whileInView={{
                            opacity: 1,
                            y: 0,
                          }}
                          viewport={{
                            once: true,
                          }}
                          transition={{
                            duration: 0.4,
                            delay:
                              index * 0.06,
                          }}
                          className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-indigo-500/30 hover:bg-indigo-500/5"
                        >
                          {/* Repository heading */}

                          <div className="flex min-w-0 items-start gap-3">
                            <GitFork
                              size={21}
                              className="mt-1 shrink-0 text-indigo-400"
                            />

                            <a
                              href={
                                repository.html_url ||
                                repository.url ||
                                `https://github.com/${GITHUB_USERNAME}/${encodeURIComponent(
                                  repository.name
                                )}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-w-0 font-semibold text-white transition hover:text-indigo-300 [overflow-wrap:anywhere]"
                            >
                              {repository.name}
                            </a>
                          </div>

                          {/* Description */}

                          <p className="mb-5 mt-4 line-clamp-3 text-sm leading-relaxed text-slate-400">
                            {repository.description ||
                              "Explore this repository on GitHub for project details and source code."}
                          </p>

                          {/* Repository statistics */}

                          <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs text-slate-400">
                            {repository.language && (
                              <span className="flex items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                                  style={{
                                    backgroundColor:
                                      languageColors[
                                        repository
                                          .language
                                      ] ||
                                      "#818cf8",
                                  }}
                                />

                                {
                                  repository.language
                                }
                              </span>
                            )}

                            <span className="flex items-center gap-1.5">
                              <Star
                                size={15}
                                className="text-yellow-400"
                              />

                              {formatNumber(
                                repository.stargazers_count ??
                                  repository.stars
                              )}
                            </span>

                            <span className="flex items-center gap-1.5">
                              <GitBranch
                                size={15}
                                className="text-cyan-400"
                              />

                              {formatNumber(
                                repository.forks_count ??
                                  repository.forks
                              )}
                            </span>
                          </div>

                          {/* Last update */}

                          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                            <CalendarDays
                              size={14}
                              className="shrink-0"
                            />

                            Updated{" "}
                            {formatDate(
                              repository.updated_at ||
                                repository.updatedAt
                            )}
                          </div>
                        </motion.article>
                      )
                    )}
                </div>
              )}
            </div>

            {/* Dashboard footer */}

            <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />

                {error
                  ? "Displaying previously loaded GitHub data"
                  : "Connected to GitHub API"}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock
                  size={15}
                  className="shrink-0"
                />

                Last retrieved:{" "}

                {formatDate(
                  lastUpdated || undefined
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}