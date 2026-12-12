import Link from 'next/link';
import { ArrowUpRight, Briefcase, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import SectionTitle from '@/components/shared/SectionTitle';
import { experienceData } from '@/data/experience';
import { getProjectBySlug } from '@/data/projectsData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="03"
          subtitle="Student leadership, event engineering operations, and skill-based technical training."
        >
          Experience & Leadership
        </SectionTitle>

        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-border sm:before:left-5">
          {experienceData.map((item) => {
            const Icon = item.category === 'Leadership & Operations' ? Users : Briefcase;

            return (
              <article
                key={item.id}
                className="relative pl-12 sm:pl-14"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-primary sm:h-10 sm:w-10"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div className="rounded-lg border border-border bg-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                    <Badge variant="secondary" className="rounded-sm font-mono text-[11px]">
                      {item.category}
                    </Badge>
                    <span className="font-mono text-xs font-medium text-foreground">
                      {item.durationSummary}
                    </span>
                  </div>

                  <div className="mt-3">
                    <h3 className="font-headline text-lg font-bold text-foreground sm:text-xl">
                      {item.organisation}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {item.location} · {item.mode}
                    </p>
                  </div>

                  {/* Role progression */}
                  <div className="mt-4 space-y-3 border-l-2 border-primary/30 pl-4">
                    {item.roles.map((role) => (
                      <div key={role.title}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-mono text-sm font-semibold text-primary">
                            {role.title}
                          </h4>
                          <span className="font-mono text-xs text-muted-foreground">
                            {role.startDate} – {role.endDate}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {role.summary}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-1.5 text-sm text-foreground/85">
                    {item.highlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {item.verificationNote && (
                    <p className="mt-4 rounded border border-border bg-background/60 px-3 py-2 font-mono text-[11px] text-muted-foreground">
                      Note: {item.verificationNote}
                    </p>
                  )}

                  {item.relatedProjectSlugs && item.relatedProjectSlugs.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/70 pt-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Related Engineering Work:
                      </span>
                      {item.relatedProjectSlugs.map((slug) => {
                        const project = getProjectBySlug(slug);
                        if (!project) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/projects/${slug}`}
                            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                          >
                            {project.title}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
