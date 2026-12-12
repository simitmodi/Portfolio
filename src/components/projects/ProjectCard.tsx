import Link from 'next/link';
import { ArrowUpRight, Award, Download, ExternalLink, FileText, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  isFlagship?: boolean;
  highlighted?: boolean;
}

export default function ProjectCard({
  project,
  isFlagship = false,
  highlighted = false,
}: ProjectCardProps) {
  const displayTechs = project.technologies.slice(0, 5);

  return (
    <article
      className={cn(
        'group flex h-full flex-col justify-between rounded-lg border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50',
        isFlagship && 'md:col-span-2 border-primary/40 bg-card',
        highlighted && 'ring-2 ring-primary/60 border-primary'
      )}
    >
      <div>
        {/* Top metadata row */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {isFlagship && (
              <Badge className="rounded-sm bg-primary px-2 py-0.5 font-mono text-[11px] font-medium text-primary-foreground">
                Flagship Project
              </Badge>
            )}
            <Badge
              variant="secondary"
              className="rounded-sm font-mono text-[11px] font-normal text-foreground/80"
            >
              {project.category}
            </Badge>
            {project.recognition && (
              <span className="inline-flex items-center gap-1 rounded-sm border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
                <Award className="h-3 w-3" aria-hidden="true" />
                {project.recognition.split('—')[0].trim()}
              </span>
            )}
          </div>
          <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
        </div>

        {/* Title & subtitle */}
        <h3
          className={cn(
            'font-headline font-bold text-foreground transition-colors group-hover:text-primary',
            isFlagship ? 'text-2xl sm:text-3xl' : 'text-xl'
          )}
        >
          <Link href={`/projects/${project.slug}`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-xs text-primary/90">{project.subtitle}</p>

        {/* Description */}
        <p
          className={cn(
            'mt-3 text-sm leading-relaxed text-muted-foreground',
            isFlagship ? 'max-w-3xl' : 'line-clamp-3'
          )}
        >
          {project.shortDescription}
        </p>

        {/* Flagship architectural preview bar */}
        {isFlagship && (
          <div className="mt-5 grid gap-3 rounded-md border border-border bg-background/60 p-4 sm:grid-cols-3">
            {project.architecture.components.slice(0, 3).map((comp, i) => {
              const [head, tail] = comp.split('(');
              return (
                <div key={i} className="space-y-1">
                  <span className="block font-mono text-[11px] text-primary">
                    0{i + 1} / Module
                  </span>
                  <p className="font-mono text-xs font-medium text-foreground">{head.trim()}</p>
                  {tail && (
                    <p className="text-[11px] text-muted-foreground">
                      {tail.replace(/\)$/, '')}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Technologies (3-5 verified pills) */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {displayTechs.map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
        <Button asChild size="sm" className="h-9">
          <Link href={`/projects/${project.slug}`}>
            <FileText className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            View Case Study
            <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Button>

        <Button asChild size="sm" variant="outline" className="h-9">
          <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
            <Github className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Source Code
          </a>
        </Button>

        {project.liveUrl && (
          <Button asChild size="sm" variant="ghost" className="h-9">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          </Button>
        )}

        {project.downloadUrl && (
          <Button asChild size="sm" variant="ghost" className="h-9">
            <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer">
              <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Download
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}
