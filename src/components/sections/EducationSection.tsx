import { GraduationCap, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import SectionTitle from '@/components/shared/SectionTitle';
import { educationData } from '@/data/education';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="05"
          subtitle="Undergraduate Computer Engineering curriculum paired with a dedicated Minor Degree in Cybersecurity."
        >
          Education & Cybersecurity Minor
        </SectionTitle>

        {/* Main Academic Card */}
        <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold text-foreground sm:text-2xl">
                  {educationData.degree} in {educationData.major}
                </h3>
                <p className="mt-1 text-sm font-medium text-foreground/85">
                  {educationData.institution}
                </p>
                <p className="text-xs text-muted-foreground">
                  {educationData.university} · {educationData.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-xs md:flex-col md:items-end">
              <Badge variant="secondary" className="rounded-sm">
                {educationData.duration}
              </Badge>
              <span className="text-muted-foreground">
                Expected Graduation: <strong className="text-foreground">{educationData.expectedGraduation}</strong>
              </span>
              <span className="rounded border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
                CGPA: {educationData.cgpa}
              </span>
            </div>
          </div>

          {/* Prominent Cybersecurity Minor Callout */}
          <div className="my-6 rounded-md border border-primary/40 bg-primary/5 p-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <h4 className="font-headline text-base font-bold text-primary">
                {educationData.minorDegree}
              </h4>
              <Badge className="rounded-sm bg-primary text-[11px] text-primary-foreground">
                Academic Minor
              </Badge>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">
              {educationData.minorHighlight}
            </p>
          </div>

          {/* 3 Coursework Groups */}
          <div className="grid gap-5 md:grid-cols-3">
            {educationData.courseworkGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-md border border-border bg-background/60 p-4"
              >
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {group.title}
                </h4>
                <ul className="space-y-1.5 text-sm text-foreground/85">
                  {group.courses.map((course) => (
                    <li key={course} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary/70" aria-hidden="true" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
