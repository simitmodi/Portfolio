import Link from 'next/link';
import { ArrowUpRight, GitBranch, Github, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionTitle from '@/components/shared/SectionTitle';
import { formatDateSafe } from '@/lib/validation';
import type { GitHubActivityData } from '@/types';

export default function GitHubSection({ activity }: { activity: GitHubActivityData }) {
  return (
    <section
      id="github"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            number="07"
            subtitle="Server-cached overview of public repositories, primary languages used across projects, and recent commits."
            className="mb-0"
          >
            GitHub Activity
          </SectionTitle>
          <div className="mb-8 md:mb-10">
            <Button asChild variant="outline" size="sm" className="h-10 font-mono text-xs">
              <a href={activity.profileUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                @{activity.username}
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          {/* Top Metrics Row (factual counts only) */}
          <div className="grid gap-4 border-b border-border pb-6 sm:grid-cols-3">
            <div className="rounded-md border border-border bg-background/60 p-4">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Personal Public Repos
              </span>
              <span className="mt-1 block font-headline text-2xl font-bold text-foreground">
                {activity.publicReposCount}
              </span>
              <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">
                + 2 Org Repos (ISTE-SAL, SHC)
              </span>
            </div>

            <div className="rounded-md border border-border bg-background/60 p-4 sm:col-span-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Languages Used Across Repositories
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activity.topLanguages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 rounded border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                    <span>{lang.name}</span>
                    <span className="text-muted-foreground">({lang.repoCount})</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Meaningful Repository Updates */}
          <div className="mt-6">
            <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <GitBranch className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Recent Repository Updates
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {activity.recentRepos.map((repo) => (
                <a
                  key={repo.fullName}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-md border border-border bg-background/60 p-4 transition-colors hover:border-primary/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-foreground group-hover:text-primary">
                        {repo.name}
                      </span>
                      {repo.language && (
                        <span className="font-mono text-[11px] text-primary">
                          {repo.language}
                        </span>
                      )}
                    </div>
                    {repo.description && (
                      <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                        {repo.description}
                      </p>
                    )}
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    Updated {formatDateSafe(repo.pushedAt)}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer timestamp */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {activity.isFallback
                ? 'Showing verified repository snapshot (GitHub API fallback)'
                : `Synced ${formatDateSafe(activity.fetchedAt)}`}
            </span>
            <Link href="/projects#foundations" className="text-primary hover:underline">
              Browse Engineering Foundations →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
