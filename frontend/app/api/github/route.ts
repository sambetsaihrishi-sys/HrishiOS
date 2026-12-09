import { NextResponse } from "next/server";

import type {
  GitHubProfile,
  GitHubRepository,
  GitHubDashboardData,
  ContributionData,
} from "@/types/github";

const GITHUB_USERNAME = "sambetsaihrishi-sys";

const GITHUB_API = "https://api.github.com";

const CACHE_DURATION = 600;

function getHeaders() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "HrishiOS-Portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization =
      `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

async function fetchGitHub<T>(
  endpoint: string
): Promise<T> {
  const response = await fetch(
    `${GITHUB_API}${endpoint}`,
    {
      headers: getHeaders(),

      next: {
        revalidate: CACHE_DURATION,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `GitHub API returned status ${response.status}`
    );
  }

  return response.json();
}

async function getRepositories(): Promise<
  GitHubRepository[]
> {
  const repositories: GitHubRepository[] = [];

  let page = 1;

  while (true) {
    const batch = await fetchGitHub<GitHubRepository[]>(
      `/users/${GITHUB_USERNAME}/repos?per_page=100&page=${page}&sort=updated&type=owner`
    );

    repositories.push(
      ...batch.filter((repo) => !repo.private)
    );

    if (batch.length < 100) {
      break;
    }

    page++;
  }

  return repositories;
}

async function getContributions(): Promise<
  ContributionData | null
> {
  if (!process.env.GITHUB_TOKEN) {
    return null;
  }

  const query = `
    query ($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(
      "https://api.github.com/graphql",
      {
        method: "POST",

        headers: {
          ...getHeaders(),
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          query,

          variables: {
            username: GITHUB_USERNAME,
          },
        }),

        next: {
          revalidate: CACHE_DURATION,
        },
      }
    );

    if (!response.ok) {
      return null;
    }

    const result = await response.json();

    if (result.errors) {
      return null;
    }

    return (
      result.data?.user?.contributionsCollection
        ?.contributionCalendar ?? null
    );
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const [profile, allRepositories, contributions] =
      await Promise.all([
        fetchGitHub<GitHubProfile>(
          `/users/${GITHUB_USERNAME}`
        ),

        getRepositories(),

        getContributions(),
      ]);

    const originalRepositories =
      allRepositories.filter(
        (repository) => !repository.fork
      );

    // Total repository stars

    const totalStars = allRepositories.reduce(
      (total, repository) =>
        total + repository.stargazers_count,
      0
    );

    // Total repository forks

    const totalForks = allRepositories.reduce(
      (total, repository) =>
        total + repository.forks_count,
      0
    );

    // Primary language distribution

    const languageMap: Record<string, number> = {};

    originalRepositories.forEach((repository) => {
      if (repository.language) {
        languageMap[repository.language] =
          (languageMap[repository.language] || 0) + 1;
      }
    });

    const totalLanguageCount = Object.values(
      languageMap
    ).reduce((total, count) => total + count, 0);

    const languages = Object.entries(languageMap)
      .map(([name, count]) => ({
        name,
        count,

        percentage: Math.round(
          (count / totalLanguageCount) * 100
        ),
      }))
      .sort((a, b) => b.count - a.count);

    // Recently updated repositories

    const repositories = [...originalRepositories]
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() -
          new Date(a.updated_at).getTime()
      )
      .slice(0, 6);

    const data: GitHubDashboardData = {
      profile,

      stats: {
        repositories: profile.public_repos,
        stars: totalStars,
        forks: totalForks,
        followers: profile.followers,
        following: profile.following,
        languages: languages.length,
      },

      repositories,

      languages,

      contributions,

      lastUpdated: new Date().toISOString(),
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error("GitHub dashboard error:", error);

    return NextResponse.json(
      {
        error: "Unable to retrieve GitHub data.",
      },
      {
        status: 502,
      }
    );
  }
}