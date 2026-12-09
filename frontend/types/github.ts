export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  private: boolean;
}

export interface LanguageStat {
  name: string;
  count: number;
  percentage: number;
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}

export interface ContributionData {
  totalContributions: number;
  weeks: {
    contributionDays: ContributionDay[];
  }[];
}

export interface GitHubDashboardData {
  profile: GitHubProfile;

  stats: {
    repositories: number;
    stars: number;
    forks: number;
    followers: number;
    following: number;
    languages: number;
  };

  repositories: GitHubRepository[];

  languages: LanguageStat[];

  contributions: ContributionData | null;

  lastUpdated: string;
}