'use client';

import { useState } from 'react';
import { Check, Copy, Download, FileText, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionTitle from '@/components/shared/SectionTitle';
import ContactForm from '@/components/forms/ContactForm';
import { personalConfig } from '@/data/personal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions blocked
    }
  };

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100svh-12rem)] flex-col justify-center bg-background py-16 md:min-h-[calc(100vh-10rem)] md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="11"
          subtitle="I'm interested in software engineering opportunities, AI automation, desktop applications, cybersecurity and technical collaborations. Feel free to reach out."
        >
          Let&apos;s Connect
        </SectionTitle>

        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          {/* Left column: Direct links + copy email + resume */}
          <div className="space-y-6 rounded-lg border border-border bg-card p-6">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Direct Email
              </span>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${personalConfig.contact.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 font-mono text-sm font-medium text-primary hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {personalConfig.contact.email}
                </a>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="h-9 font-mono text-xs"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="mr-1.5 h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="border-t border-border/70 pt-5">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Professional Profiles
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <Button asChild variant="outline" size="sm" className="h-10">
                  <a
                    href={personalConfig.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="h-10">
                  <a
                    href={personalConfig.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2 h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                </Button>
                <Button asChild variant="ghost" size="sm" className="h-10 text-muted-foreground">
                  <a
                    href={personalConfig.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram className="mr-2 h-4 w-4" aria-hidden="true" />
                    Instagram
                  </a>
                </Button>
              </div>
            </div>

            {(personalConfig.resume.viewUrl || personalConfig.resume.downloadPdfPath) && (
              <div className="border-t border-border/70 pt-5">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Résumé
                </span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {personalConfig.resume.viewUrl && (
                    <Button asChild size="sm" className="h-10">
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
                    <Button asChild size="sm" variant="outline" className="h-10">
                      <a href={personalConfig.resume.downloadPdfPath} download>
                        <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                        Download Résumé
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right column: Validated Firestore contact form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
