import { Compass } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import SectionTitle from '@/components/shared/SectionTitle';
import { exploringCategories } from '@/data/exploring';

export default function ExploringSection() {
  return (
    <section
      id="exploring"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="06"
          subtitle="Emerging engineering domains I am actively studying or targeting next — kept distinct from skills already proven in production or projects."
        >
          Currently Exploring
        </SectionTitle>

        <div className="grid gap-5 md:grid-cols-2">
          {exploringCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <Compass className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    <h3 className="font-headline text-base font-bold text-foreground">
                      {cat.title}
                    </h3>
                  </div>
                  <Badge variant="outline" className="shrink-0 rounded-sm font-mono text-[10px]">
                    {cat.statusLabel}
                  </Badge>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cat.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                {cat.homepageTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground/85"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
