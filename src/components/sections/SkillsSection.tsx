'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SectionTitle from '@/components/shared/SectionTitle';
import { cn } from '@/lib/utils';
import { skillDisciplines, skillProjectIndex } from '@/data/skills';
import { getProjectBySlug } from '@/data/projectsData';

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [showAllDisciplines, setShowAllDisciplines] = useState(false);

  const primaryDisciplines = skillDisciplines.filter((d) => d.tier === 'primary');
  const secondaryDisciplines = skillDisciplines.filter((d) => d.tier === 'secondary');
  const supportingDisciplines = skillDisciplines.filter((d) => d.tier === 'supporting');

  const visibleDisciplines = showAllDisciplines
    ? [...primaryDisciplines, ...secondaryDisciplines, ...supportingDisciplines]
    : [...primaryDisciplines, ...secondaryDisciplines.slice(0, 2), ...supportingDisciplines];

  const matchingSlugs = selectedSkill ? skillProjectIndex[selectedSkill] ?? [] : [];
  const matchingProjects = matchingSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="skills"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            number="04"
            subtitle="Organized by engineering discipline and separated between practical project experience and academic study. Select any technology to inspect associated projects."
            className="mb-0"
          >
            Technical Skills
          </SectionTitle>

          <div className="mb-8 flex items-center gap-4 font-mono text-[11px] text-muted-foreground md:mb-10">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              Practical Project Use
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-muted-foreground" aria-hidden="true" />
              Academic Foundation
            </span>
          </div>
        </div>

        {/* Interactive Project Discovery Bar */}
        {selectedSkill && (
          <div
            role="region"
            aria-live="polite"
            className="mb-8 rounded-lg border border-primary/40 bg-primary/5 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs">
                <span className="text-muted-foreground">Projects using </span>
                <span className="font-semibold text-primary">{selectedSkill}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedSkill(null)}
                className="h-8 px-2 font-mono text-xs"
              >
                <X className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                Clear
              </Button>
            </div>

            {matchingProjects.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {matchingProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>{project.title}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      ({project.year})
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                Verified through academic coursework and foundational repositories.
              </p>
            )}
          </div>
        )}

        {/* Discipline Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {visibleDisciplines.map((discipline) => (
            <div
              key={discipline.id}
              className={cn(
                'rounded-lg border border-border bg-card p-5',
                discipline.tier === 'supporting' && 'md:col-span-2 bg-card/60'
              )}
            >
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-headline text-base font-bold text-foreground">
                  {discipline.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {discipline.tier === 'supporting'
                    ? 'Supporting Capability'
                    : discipline.tier === 'primary'
                    ? 'Primary Focus'
                    : 'Secondary'}
                </span>
              </div>
              <p className="mb-4 text-xs text-muted-foreground">{discipline.subtitle}</p>

              <div className="flex flex-wrap gap-2">
                {discipline.skills.map((skill) => {
                  const isSelected = selectedSkill === skill.name;
                  const hasProjects = (skillProjectIndex[skill.name]?.length ?? 0) > 0;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() =>
                        setSelectedSkill((prev) => (prev === skill.name ? null : skill.name))
                      }
                      title={skill.context || skill.name}
                      aria-pressed={isSelected}
                      className={cn(
                        'inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors',
                        isSelected
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-foreground hover:border-primary/50 hover:text-primary'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          isSelected
                            ? 'bg-primary-foreground'
                            : skill.maturity === 'practical'
                            ? 'bg-primary'
                            : 'border border-muted-foreground'
                        )}
                      />
                      <span>{skill.name}</span>
                      {hasProjects && (
                        <Badge
                          variant="secondary"
                          className={cn(
                            'ml-0.5 h-4 px-1 text-[10px]',
                            isSelected && 'bg-primary-foreground/20 text-primary-foreground'
                          )}
                        >
                          {skillProjectIndex[skill.name].length}
                        </Badge>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowAllDisciplines((v) => !v)}
            className="h-auto min-h-[40px] max-w-full whitespace-normal px-4 py-2 text-center font-mono text-xs"
          >
            {showAllDisciplines
              ? 'Show Compact Skill Matrix'
              : 'Show Databases, Cloud Tooling & CS Fundamentals'}
          </Button>
        </div>
      </div>
    </section>
  );
}
