import Link from 'next/link';
import { ArrowRight, Download, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedName from '@/components/shared/AnimatedName';
import { AhmedabadTelemetryStrip } from '@/components/shared/LiveClock';
import { personalConfig } from '@/data/personal';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-12 sm:py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

      <div className="container relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top bar: availability + live Ahmedabad clock/weather */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          {personalConfig.availability.enabled ? (
            <div className="inline-flex max-w-full items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-xs text-primary">
              <span className="h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span className="break-words">{personalConfig.availability.status}</span>
            </div>
          ) : (
            <div />
          )}

          <AhmedabadTelemetryStrip />
        </div>

        {/* Core Identity */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            {personalConfig.role}
          </p>

          <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            <AnimatedName text={personalConfig.name} />
          </h1>

          <p className="mt-3 font-mono text-sm font-medium text-primary sm:text-base">
            {personalConfig.headlineSubline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            {personalConfig.tagline}
          </p>

          {/* Metadata strip */}
          <dl className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border/80 py-3 font-mono text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Location</dt>
              <dd className="text-foreground">{personalConfig.location.shortLabel}</dd>
            </div>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <div>
              <dt className="sr-only">Degree</dt>
              <dd>{personalConfig.academicBadge.degreeShort}</dd>
            </div>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <div>
              <dt className="sr-only">Graduation</dt>
              <dd>{personalConfig.academicBadge.classYear}</dd>
            </div>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <div>
              <dt className="sr-only">Minor</dt>
              <dd className="font-medium text-primary">{personalConfig.academicBadge.minor}</dd>
            </div>
          </dl>

          {/* Primary & Secondary Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-11 px-5">
              <Link href="#projects">
                Explore My Work
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            {personalConfig.resume.viewUrl && (
              <Button asChild size="lg" variant="outline" className="h-11 px-5">
                <a
                  href={personalConfig.resume.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                  View Résumé
                </a>
              </Button>
            )}

            {personalConfig.resume.downloadPdfPath && (
              <Button asChild size="lg" variant="outline" className="h-11 px-5">
                <a href={personalConfig.resume.downloadPdfPath} download>
                  <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                  Download Résumé
                </a>
              </Button>
            )}
          </div>

          {/* Direct Profile Links */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a
              href={personalConfig.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs transition-colors hover:text-primary"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={personalConfig.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs transition-colors hover:text-primary"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={`mailto:${personalConfig.contact.email}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {personalConfig.contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
