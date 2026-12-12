'use client';

import Link from 'next/link';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalConfig } from '@/data/personal';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-card/50 py-10 text-sm text-muted-foreground">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-headline text-sm font-bold text-foreground">
              {personalConfig.name}
            </p>
            <p className="font-mono text-xs">
              {personalConfig.location.headerLabel} · Software Engineer
            </p>
            <p className="text-xs">
              &copy;{' '}
              <Link
                href="/login"
                className="hover:text-primary transition-colors"
                title="Admin Access"
              >
                {currentYear}
              </Link>{' '}
              {personalConfig.name}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={personalConfig.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalConfig.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalConfig.contact.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-border/70 pt-5 font-mono text-xs sm:flex-row sm:items-center">
          <p>Proudly visualized and made in India</p>
          <a
            href={personalConfig.contact.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:underline"
          >
            Portfolio Source Code on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
