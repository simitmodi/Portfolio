import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookMarked, Github, Loader2 } from 'lucide-react';
import PortfolioShell from '@/components/shared/PortfolioShell';
import ProjectFilters from '@/components/projects/ProjectFilters';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  foundationRepos,
  githubProfileRepo,
  projectsData,
} from '@/data/projectsData';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata({
  title: 'Projects & Engineering Archive | Simit Modi',
  description:
    'Explore desktop applications, AI automation prototypes, systems & networking utilities, cybersecurity-conscious platforms, and foundational repositories built by Simit Modi.',
  path: '/projects',
});

export default function ProjectsArchivePage() {
  return (
    <PortfolioShell>
      <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-primary">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Projects</span>
        </nav>

        <header className="mb-10 border-b border-border pb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            Complete Archive
          </span>
          <h1 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Projects & Engineering Work
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Curated software engineering projects across desktop applications, local networking, AI prototypes, role-based access systems, and data pipelines — verified directly against source repositories.
          </p>
        </header>

        <Suspense
          fallback={
            <div className="flex h-48 items-center justify-center rounded-lg border border-border bg-card">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          }
        >
          <ProjectFilters projects={projectsData} />
        </Suspense>

        {/* Engineering Foundations */}
        <section id="foundations" className="mt-16 border-t border-border pt-12 scroll-mt-16">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                CS Fundamentals & Practice
              </span>
              <h2 className="mt-1 font-headline text-2xl font-bold text-foreground">
                Engineering Foundations
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                Supporting academic coursework, DSA practice, socket programming labs, and language foundations.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="h-9 font-mono text-xs">
              <a href={githubProfileRepo.profileUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                GitHub Profile ({githubProfileRepo.name})
              </a>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {foundationRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <BookMarked className="h-4 w-4 text-primary" aria-hidden="true" />
                    <Badge variant="secondary" className="rounded-sm font-mono text-[10px]">
                      {repo.language}
                    </Badge>
                  </div>
                  <h3 className="font-mono text-sm font-bold text-foreground group-hover:text-primary">
                    {repo.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-primary/90">{repo.focus}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {repo.summary}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground group-hover:text-primary">
                  Inspect Repository
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </PortfolioShell>
  );
}
