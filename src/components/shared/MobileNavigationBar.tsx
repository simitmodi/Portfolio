'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { personalConfig } from '@/data/personal';
import { mainNavItems } from './SideNavigationBar';
import { LiveTime, LiveWeather } from './LiveClock';
import MobileThemeSwitcher from './MobileThemeSwitcher';

const MobileNavigationBar = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (!isHome) {
      if (pathname.startsWith('/projects')) setActiveSection('projects');
      else if (pathname.startsWith('/blog')) setActiveSection('blog');
      else setActiveSection('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.4] }
    );

    mainNavItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome, pathname]);

  const handleNavClick = (id: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (!isHome) return;
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md md:hidden">
      <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-4">
        <Link
          href="/#hero"
          className="flex items-center gap-2 rounded-md py-1 pr-2 font-headline text-base font-bold text-primary whitespace-nowrap"
        >
          <span>{personalConfig.name}</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <div className="hidden xs:flex items-center gap-2 rounded-md border border-border bg-card px-2 py-1.5">
            <LiveTime compact />
          </div>
          <div className="flex items-center rounded-md border border-border bg-card px-2 py-1.5">
            <LiveWeather compact />
          </div>

          <MobileThemeSwitcher />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 border-border bg-card"
                aria-label="Open navigation menu"
                aria-expanded={open}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[280px] flex-col justify-between p-6">
              <div>
                <SheetHeader className="border-b border-border pb-4 text-left">
                  <SheetTitle className="font-headline text-lg text-primary">
                    {personalConfig.name}
                  </SheetTitle>
                  <SheetDescription className="font-mono text-xs">
                    {personalConfig.role} · {personalConfig.location.shortLabel}
                  </SheetDescription>
                </SheetHeader>

                <nav className="mt-5 flex flex-col space-y-1" aria-label="Mobile sections">
                  {mainNavItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={(e) => handleNavClick(item.id, e)}
                        className={cn(
                          'flex min-h-[44px] items-center rounded-md px-3 text-sm transition-colors',
                          isActive
                            ? 'bg-secondary font-semibold text-primary'
                            : 'text-foreground/80 hover:bg-secondary/60 hover:text-foreground'
                        )}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    Ahmedabad
                  </span>
                  <LiveTime compact />
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={personalConfig.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-foreground hover:text-primary"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={personalConfig.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-foreground hover:text-primary"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${personalConfig.contact.email}`}
                    aria-label="Email Simit Modi"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-foreground hover:text-primary"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default MobileNavigationBar;
