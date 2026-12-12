import SectionTitle from '@/components/shared/SectionTitle';
import { personalConfig } from '@/data/personal';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle number="08" subtitle="Background, engineering mindset, and personal interests.">
          About Me
        </SectionTitle>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 rounded-lg border border-border bg-card p-6 sm:p-8 lg:col-span-2">
            {personalConfig.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-foreground/85 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              Outside Engineering
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Areas that shape how I think about precision, systems, and design.
            </p>
            <ul className="mt-4 divide-y divide-border/70">
              {personalConfig.about.interests.map((interest) => (
                <li key={interest.label} className="py-2.5 first:pt-0 last:pb-0">
                  <span className="block font-mono text-sm font-medium text-foreground">
                    {interest.label}
                  </span>
                  <span className="text-xs text-muted-foreground">{interest.note}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
