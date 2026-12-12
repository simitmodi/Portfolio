import type { GitHubActivityData, GitHubRepoSummary } from '@/types';
import { personalConfig } from '@/data/personal';

interface RawGitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
}

// Verified baseline snapshot (2026-12-12) used strictly as a resilient fallback when GitHub API is rate-limited/offline.
const FALLBACK_GITHUB_DATA: GitHubActivityData = {
  username: 'simitmodi',
  profileUrl: personalConfig.contact.github,
  publicReposCount: 20,
  topLanguages: [
    { name: 'Java', repoCount: 7 },
    { name: 'TypeScript', repoCount: 4 },
    { name: 'Python', repoCount: 3 },
    { name: 'JavaScript', repoCount: 1 },
    { name: 'HTML', repoCount: 2 },
    { name: 'PHP', repoCount: 2 },
  ],
  recentRepos: [
    {
      name: 'TimeLogger',
      fullName: 'simitmodi/TimeLogger',
      url: 'https://github.com/simitmodi/TimeLogger',
      description: 'Java Swing study tracker, GATE-style scientific calculator & AI coaching.',
      language: 'Java',
      pushedAt: '2026-12-12T06:23:09Z',
      stars: 0,
      fork: false,
      archived: false,
    },
    {
      name: 'TransFiles',
      fullName: 'simitmodi/TransFiles',
      url: 'https://github.com/simitmodi/TransFiles',
      description: 'FastAPI local Wi-Fi file explorer & HTTP 206 media server with ES5 client.',
      language: 'Python',
      pushedAt: '2026-11-30T16:15:46Z',
      stars: 0,
      fork: false,
      archived: false,
    },
    {
      name: 'CampusCloud',
      fullName: 'simitmodi/CampusCloud',
      url: 'https://github.com/simitmodi/CampusCloud',
      description: 'Local Azure Portal sandbox & GTU academic AI assistant prototype.',
      language: 'JavaScript',
      pushedAt: '2026-09-03T15:07:43Z',
      stars: 0,
      fork: false,
      archived: false,
    },
    {
      name: 'Stride',
      fullName: 'simitmodi/Stride',
      url: 'https://github.com/simitmodi/Stride',
      description: 'Role-based banking appointment scheduling & document guidance platform.',
      language: 'TypeScript',
      pushedAt: '2026-04-25T19:51:21Z',
      stars: 0,
      fork: false,
      archived: false,
    },
  ],
  fetchedAt: '2026-12-12T07:00:00Z',
  isFallback: true,
};

const EXCLUDED_FROM_RECENT = new Set(['Daylight-Planner', 'SportsIQ', 'simitmodi']);

export async function getGitHubActivity(): Promise<GitHubActivityData> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'simitmodi-portfolio-app',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(
      'https://api.github.com/users/simitmodi/repos?per_page=100&sort=pushed&direction=desc',
      {
        headers,
        signal: controller.signal,
        // 12-hour server-side cache per performance & rate-limit guidelines
        next: { revalidate: 43200 },
      }
    );

    clearTimeout(timeoutId);

    if (!response.ok) {
      return FALLBACK_GITHUB_DATA;
    }

    const repos: RawGitHubRepo[] = await response.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      return FALLBACK_GITHUB_DATA;
    }

    const nonForkRepos = repos.filter((repo) => !repo.fork && !repo.archived);

    const languageCounts = new Map<string, number>();
    for (const repo of nonForkRepos) {
      if (repo.language) {
        languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const topLanguages = Array.from(languageCounts.entries())
      .map(([name, repoCount]) => ({ name, repoCount }))
      .sort((a, b) => b.repoCount - a.repoCount)
      .slice(0, 6);

    const recentRepos: GitHubRepoSummary[] = nonForkRepos
      .filter((repo) => !EXCLUDED_FROM_RECENT.has(repo.name))
      .slice(0, 4)
      .map((repo) => ({
        name: repo.name,
        fullName: repo.full_name,
        url: repo.html_url,
        description: repo.description,
        language: repo.language,
        pushedAt: repo.pushed_at,
        stars: repo.stargazers_count,
        fork: repo.fork,
        archived: repo.archived,
      }));

    return {
      username: 'simitmodi',
      profileUrl: personalConfig.contact.github,
      publicReposCount: repos.length,
      topLanguages,
      recentRepos: recentRepos.length > 0 ? recentRepos : FALLBACK_GITHUB_DATA.recentRepos,
      fetchedAt: new Date().toISOString(),
      isFallback: false,
    };
  } catch {
    return FALLBACK_GITHUB_DATA;
  }
}
