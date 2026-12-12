'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { personalConfig } from '@/data/personal';
import ThemeSwitcher from '@/components/shared/ThemeSwitcher';

export const mainNavItems = [
  { name: 'Home', href: '/#hero', id: 'hero' },
  { name: 'Projects', href: '/#projects', id: 'projects' },
  { name: 'Experience', href: '/#experience', id: 'experience' },
  { name: 'Skills', href: '/#skills', id: 'skills' },
  { name: 'Education', href: '/#education', id: 'education' },
  { name: 'About', href: '/#about', id: 'about' },
  { name: 'Writing', href: '/#blog', id: 'blog' },
  { name: 'Contact', href: '/#contact', id: 'contact' },
] as const;

const SideNavigationBar = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeSection, setActiveSection] = useState<string>('hero');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!isHome) {
      if (pathname.startsWith('/projects')) setActiveSection('projects');
      else if (pathname.startsWith('/blog')) setActiveSection('blog');
      else setActiveSection('');
      return;
    }

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const sectionIds = [
      'hero',
      'engineering-focus',
      'projects',
      'experience',
      'skills',
      'education',
      'exploring',
      'github',
      'about',
      'achievements',
      'blog',
      'contact',
    ];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        const id = visible[0].target.id;
        if (id === 'engineering-focus') setActiveSection('hero');
        else if (id === 'exploring' || id === 'github' || id === 'achievements') setActiveSection('about');
        else setActiveSection(id);
      }
    };

    observerRef.current = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '-18% 0px -55% 0px',
      threshold: [0.05, 0.25, 0.5],
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [isHome, pathname]);

  const handleAnchorClick = (id: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <aside
      aria-label="Primary sidebar navigation"
      className="fixed left-0 top-0 z-40 hidden h-screen w-56 flex-col border-r border-sidebar-border bg-sidebar p-5 md:flex"
    >
      {/* Brand Header */}
      <div className="border-b border-sidebar-border pb-4">
        <Link
          href="/#hero"
          onClick={(e) => handleAnchorClick('hero', e)}
          className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          <span className="block whitespace-nowrap font-headline text-lg font-bold text-primary transition-colors group-hover:text-foreground">
            {personalConfig.name}
          </span>
          <span className="mt-0.5 block whitespace-nowrap font-mono text-[11px] text-muted-foreground">
            Software Engineer
          </span>
        </Link>
      </div>

      {/* Section Links */}
      <nav className="my-6 flex flex-1 flex-col justify-center space-y-1" aria-label="Page sections">
        {mainNavItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={(e) => handleAnchorClick(item.id, e)}
              aria-current={isActive ? 'location' : undefined}
              className={cn(
                'group flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors duration-150',
                isActive
                  ? 'bg-sidebar-accent font-medium text-primary'
                  : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground'
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'h-px flex-shrink-0 transition-all duration-200',
                  isActive ? 'w-6 bg-primary' : 'w-4 bg-border group-hover:w-6 group-hover:bg-primary'
                )}
              />
              <span className="whitespace-nowrap">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Meta & Controls */}
      <div className="mt-auto space-y-3 border-t border-sidebar-border pt-4">
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-primary" aria-hidden="true" />
          <span className="truncate">{personalConfig.location.shortLabel}</span>
        </div>

        <ThemeSwitcher />

        <div className="flex items-center justify-between pt-1">
          <a
            href={personalConfig.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-card hover:text-primary"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={personalConfig.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-card hover:text-primary"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${personalConfig.contact.email}`}
            aria-label="Send email to Simit Modi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-card hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </aside>
  );
};

export default SideNavigationBar;
