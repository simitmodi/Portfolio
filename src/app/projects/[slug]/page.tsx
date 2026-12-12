import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Download,
  ExternalLink,
  Github,
  Layers,
  Shield,
  Terminal,
} from 'lucide-react';
import PortfolioShell from '@/components/shared/PortfolioShell';
import ProjectArchitectureDiagram from '@/components/projects/ProjectArchitectureDiagram';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getProjectBySlug, projectsData } from '@/data/projectsData';
import { baseUrl, buildPageMetadata } from '@/lib/metadata';
import { formatDateSafe } from '@/lib/validation';

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Project Not Found | Simit Modi',
      description: 'The requested project case study could not be found.',
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${project.title} — Case Study | Simit Modi`,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = projectsData[currentIndex];
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  const relatedProjects = projectsData
    .filter(
      (p) =>
        p.slug !== project.slug &&
        (p.category === project.category ||
          p.technologies.some((t) => project.technologies.includes(t)))
    )
    .slice(0, 2);

  const sourceCodeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.fullDescription,
    codeRepository: project.repositoryUrl,
    programmingLanguage: project.languages,
    url: `${baseUrl}/projects/${project.slug}`,
    author: {
      '@type': 'Person',
      name: 'Simit Modi',
      url: baseUrl,
    },
  };

  return (
    <PortfolioShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sourceCodeJsonLd) }}
      />

      <article className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/projects" className="hover:text-primary">
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{project.title}</span>
        </nav>

        {/* Case Study Header */}
        <header className="border-b border-border pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge className="rounded-sm bg-primary font-mono text-[11px] text-primary-foreground">
              {project.classification}
            </Badge>
            <Badge variant="secondary" className="rounded-sm font-mono text-[11px]">
              {project.category}
            </Badge>
            <Badge variant="outline" className="rounded-sm font-mono text-[11px]">
              {project.status}
            </Badge>
          </div>

          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-primary sm:text-base">
            {project.subtitle}
          </p>

          {project.recognition && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-primary/35 bg-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-primary">
              <Award className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
              <span>{project.recognition}</span>
            </div>
          )}

          {/* Key Metadata Grid */}
          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-border bg-card p-4 font-mono text-xs sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">Role</dt>
              <dd className="mt-1 font-sans text-sm font-medium text-foreground">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Team</dt>
              <dd className="mt-1 font-sans text-sm font-medium text-foreground">
                {project.team}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Year</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{project.year}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Last Updated</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {formatDateSafe(project.lastUpdated)}
              </dd>
            </div>
          </dl>

          {/* Verified External Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild size="sm" className="h-10">
              <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                View Source Code
              </a>
            </Button>

            {project.liveUrl && (
              <Button asChild size="sm" variant="outline" className="h-10">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              </Button>
            )}

            {project.downloadUrl && (
              <Button asChild size="sm" variant="outline" className="h-10">
                <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                  Download Release
                </a>
              </Button>
            )}

            {project.relatedRepoUrl && (
              <Button asChild size="sm" variant="ghost" className="h-10 font-mono text-xs">
                <a href={project.relatedRepoUrl} target="_blank" rel="noopener noreferrer">
                  {project.relatedRepoLabel || 'Related Repository'}
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        </header>

        {/* Case Study Body */}
        <div className="mt-10 space-y-12">
          {/* 01 Overview */}
          <section aria-labelledby="cs-overview">
            <h2 id="cs-overview" className="font-headline text-xl font-bold text-foreground">
              01. Overview & Motivation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {project.fullDescription}
            </p>
            <div className="mt-4 rounded-md border border-border bg-card p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                Why This Was Built
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {project.motivation}
              </p>
            </div>
          </section>

          {/* 02 Problem Statement */}
          <section aria-labelledby="cs-problem">
            <h2 id="cs-problem" className="font-headline text-xl font-bold text-foreground">
              02. Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {project.problemStatement}
            </p>
          </section>

          {/* 03 Verified Stack */}
          <section aria-labelledby="cs-stack">
            <h2 id="cs-stack" className="font-headline text-xl font-bold text-foreground">
              03. Verified Technology Stack
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                  Languages
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.languages.map((l) => (
                    <Badge key={l} variant="secondary" className="rounded-sm font-mono text-[11px]">
                      {l}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                  Frameworks & Libraries
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.frameworks.map((f) => (
                    <Badge key={f} variant="secondary" className="rounded-sm font-mono text-[11px]">
                      {f}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="rounded-md border border-border bg-card p-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                  Target Platforms
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.platforms.map((pl) => (
                    <Badge key={pl} variant="secondary" className="rounded-sm font-mono text-[11px]">
                      {pl}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04 System Architecture & Data Flow */}
          <section aria-labelledby="cs-architecture">
            <h2 id="cs-architecture" className="font-headline text-xl font-bold text-foreground">
              04. System Architecture & Data Flow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.architecture.summary}
            </p>

            <div className="mt-4">
              <ProjectArchitectureDiagram type={project.architecture.diagramType} title={project.title} />
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-md border border-border bg-card p-5">
                <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Core Components
                </h3>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {project.architecture.components.map((comp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-border bg-card p-5">
                <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  Data Flow
                </h3>
                <ol className="space-y-2 text-sm text-foreground/85">
                  {project.architecture.dataFlowSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-primary">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* 05 Workflow & Core Functionality */}
          <section aria-labelledby="cs-features">
            <h2 id="cs-features" className="font-headline text-xl font-bold text-foreground">
              05. Workflow & Core Functionality
            </h2>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <div className="rounded-md border border-border bg-card p-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-primary">
                  Application Workflow
                </h3>
                <ol className="space-y-2 text-sm text-foreground/85">
                  {project.workflow.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-primary">
                        {i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-md border border-border bg-card p-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-primary">
                  Verified Capabilities
                </h3>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 06 Engineering Challenges & Decisions */}
          <section aria-labelledby="cs-engineering">
            <h2 id="cs-engineering" className="font-headline text-xl font-bold text-foreground">
              06. Engineering Challenges & Technical Decisions
            </h2>

            <div className="mt-4 space-y-4">
              {project.engineeringChallenges.map((ch, i) => (
                <div key={i} className="rounded-md border border-border bg-card p-5">
                  <h3 className="font-mono text-sm font-semibold text-primary">{ch.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{ch.detail}</p>
                </div>
              ))}
            </div>

            {project.technicalDecisions.length > 0 && (
              <div className="mt-5 space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Architectural Trade-offs
                </h3>
                {project.technicalDecisions.map((td, i) => (
                  <div key={i} className="rounded-md border border-border bg-background/60 p-4">
                    <p className="font-mono text-xs font-semibold text-foreground">
                      Decision: {td.decision}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Rationale: {td.rationale}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 07 Security & Limitations */}
          <section aria-labelledby="cs-security">
            <h2 id="cs-security" className="font-headline text-xl font-bold text-foreground">
              07. Security Considerations & Limitations
            </h2>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <div className="rounded-md border border-primary/30 bg-primary/5 p-5">
                <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  Security & Privacy Notes
                </h3>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {project.securityConsiderations.map((sec, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>
                {project.performanceConsiderations && project.performanceConsiderations.length > 0 && (
                  <div className="mt-4 border-t border-primary/20 pt-3">
                    <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                      Performance Considerations
                    </h4>
                    <ul className="space-y-1.5 text-xs text-foreground/80">
                      {project.performanceConsiderations.map((perf, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <span>{perf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="rounded-md border border-border bg-card p-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Known Limitations
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {project.limitations.map((lim, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 08 Architectural Snapshots (Typography-based authentic fallbacks) */}
          <section aria-labelledby="cs-preview">
            <h2 id="cs-preview" className="font-headline text-xl font-bold text-foreground">
              08. System Overview Cards
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot, i) => (
                <div
                  key={i}
                  className="bg-engineering-grid rounded-lg border border-border bg-card p-6"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    Verified Module Snapshot · 0{i + 1}
                  </span>
                  <h3 className="mt-2 font-headline text-base font-bold text-foreground">
                    {shot.fallbackTitle}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {shot.fallbackMeta}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-foreground/80">
                    {shot.caption}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 09 Learnings & Future Improvements */}
          <section aria-labelledby="cs-future">
            <h2 id="cs-future" className="font-headline text-xl font-bold text-foreground">
              09. Lessons Learned & Future Improvements
            </h2>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <div className="rounded-md border border-border bg-card p-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-primary">
                  Key Takeaways
                </h3>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {project.learnings.map((l, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-border bg-card p-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-primary">
                  Planned Next Steps
                </h3>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {project.futureImprovements.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex flex-col rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Project
                </span>
                <span className="mt-1 font-headline text-sm font-bold text-foreground group-hover:text-primary">
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>
          <div>
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col items-end rounded-lg border border-border bg-card p-4 text-right transition-colors hover:border-primary/50"
              >
                <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 font-headline text-sm font-bold text-foreground group-hover:text-primary">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </nav>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="mt-10 border-t border-border pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Related Engineering Projects
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="group rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50"
                >
                  <span className="font-mono text-[11px] text-primary">{rel.category}</span>
                  <h3 className="mt-1 font-headline text-base font-bold text-foreground group-hover:text-primary">
                    {rel.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {rel.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </PortfolioShell>
  );
}
