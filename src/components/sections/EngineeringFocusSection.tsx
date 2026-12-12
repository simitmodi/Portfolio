import Link from 'next/link';
import { Cpu, Monitor, Shield, ArrowUpRight } from 'lucide-react';
import SectionTitle from '@/components/shared/SectionTitle';
import { engineeringFocusDomains } from '@/data/engineeringFocus';
import { getProjectBySlug } from '@/data/projectsData';

const ICON_MAP = {
  cpu: Cpu,
  monitor: Monitor,
  shield: Shield,
};

export default function EngineeringFocusSection() {
  return (
    <section
      id="engineering-focus"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="01"
          subtitle="Core engineering areas shaping my desktop tools, intelligent automation workflows, and security-conscious software design."
        >
          Engineering Focus
        </SectionTitle>

        <div className="grid gap-6 md:grid-cols-3">
          {engineeringFocusDomains.map((domain) => {
            const Icon = ICON_MAP[domain.iconName];
            return (
              <div
                key={domain.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-colors duration-150 hover:border-primary/40"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {domain.number} /
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-headline text-lg font-bold text-foreground">
                    {domain.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {domain.description}
                  </p>

                  {domain.academicNote && (
                    <p className="mt-3 rounded border border-primary/25 bg-primary/5 px-3 py-2 text-xs leading-relaxed text-foreground/90">
                      {domain.academicNote}
                    </p>
                  )}

                  <div className="mt-4">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Verified Stack & Concepts
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {domain.verifiedTechnologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-border/70 pt-3.5">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Related Work
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {domain.relatedProjectSlugs.map((slug) => {
                      const project = getProjectBySlug(slug);
                      if (!project) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/projects/${slug}`}
                          className="inline-flex items-center gap-0.5 font-mono text-xs text-primary hover:underline"
                        >
                          {project.title.split('(')[0].trim()}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
