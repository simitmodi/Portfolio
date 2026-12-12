import Link from 'next/link';
import { ArrowUpRight, Award, Trophy, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import SectionTitle from '@/components/shared/SectionTitle';
import { achievementsData } from '@/data/achievements';

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="09"
          subtitle="Verified competition results, hackathon submissions, and technical leadership milestones."
        >
          Achievements
        </SectionTitle>

        <div className="grid gap-5 md:grid-cols-3">
          {achievementsData.map((item) => {
            const Icon =
              item.type === 'Competition'
                ? Trophy
                : item.type === 'Leadership'
                ? Users
                : Award;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <Badge variant="secondary" className="rounded-sm font-mono text-[11px]">
                      {item.date}
                    </Badge>
                  </div>

                  <h3 className="font-headline text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-primary">
                    {item.issuer}
                    {item.scope ? ` · ${item.scope}` : ''}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-border/70 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  {item.relatedProjectSlug && (
                    <Link
                      href={`/projects/${item.relatedProjectSlug}`}
                      className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                    >
                      View Project Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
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
