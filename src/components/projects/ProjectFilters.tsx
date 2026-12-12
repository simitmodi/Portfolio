'use client';

import { useMemo, useState, useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Filter, RotateCcw, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import ProjectCard from '@/components/projects/ProjectCard';
import { cn } from '@/lib/utils';
import type { Project, ProjectCategory } from '@/types';

type SortOption = 'featured' | 'newest' | 'alphabetical';

export default function ProjectArchiveClient({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState<string>(searchParams.get('category') ?? 'All');
  const [tech, setTech] = useState<string>(searchParams.get('tech') ?? 'All');
  const [year, setYear] = useState<string>(searchParams.get('year') ?? 'All');
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'featured'
  );

  // Sync URL query params for shareable filters
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'All') params.set('category', category);
    if (tech !== 'All') params.set('tech', tech);
    if (year !== 'All') params.set('year', year);
    if (sort !== 'featured') params.set('sort', sort);

    const qs = params.toString();
    const target = qs ? `${pathname}?${qs}` : pathname;
    router.replace(target, { scroll: false });
  }, [query, category, tech, year, sort, pathname, router]);

  // Only show categories that contain at least one project
  const availableCategories = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const p of projects) {
      const cats = new Set<ProjectCategory>([p.category, ...p.secondaryCategories]);
      cats.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1));
    }
    return Array.from(counts.entries())
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1]);
  }, [projects]);

  const availableTechs = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      p.technologies.forEach((t) => set.add(t));
      p.languages.forEach((l) => set.add(l));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const availableYears = useMemo(() => {
    const set = new Set<number>();
    projects.forEach((p) => set.add(p.year));
    return Array.from(set).sort((a, b) => b - a);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = projects.filter((p) => {
      if (category !== 'All') {
        const matchesCat =
          p.category === category ||
          p.secondaryCategories.includes(category as ProjectCategory);
        if (!matchesCat) return false;
      }

      if (tech !== 'All') {
        const allTech = [...p.technologies, ...p.languages, ...p.frameworks];
        if (!allTech.some((item) => item.toLowerCase() === tech.toLowerCase())) {
          return false;
        }
      }

      if (year !== 'All' && String(p.year) !== year) {
        return false;
      }

      if (q) {
        const haystack = [
          p.title,
          p.subtitle,
          p.shortDescription,
          p.category,
          ...p.technologies,
          ...p.languages,
          ...p.frameworks,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'newest') {
        return b.lastUpdated.localeCompare(a.lastUpdated);
      }
      if (sort === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      // featured order first, then year desc
      const aOrd = a.featured ? a.featuredOrder ?? 50 : 99;
      const bOrd = b.featured ? b.featuredOrder ?? 50 : 99;
      if (aOrd !== bOrd) return aOrd - bOrd;
      return b.year - a.year;
    });
  }, [projects, query, category, tech, year, sort]);

  const hasActiveFilters =
    query.trim() !== '' || category !== 'All' || tech !== 'All' || year !== 'All' || sort !== 'featured';

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setTech('All');
    setYear('All');
    setSort('featured');
  };

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="space-y-4 rounded-lg border border-border bg-card p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, languages, or architecture..."
              aria-label="Search projects"
              className="h-10 pl-9"
            />
          </div>

          <div className="md:col-span-3">
            <Select value={tech} onValueChange={setTech}>
              <SelectTrigger aria-label="Filter by technology" className="h-10">
                <SelectValue placeholder="Technology" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Technologies</SelectItem>
                {availableTechs.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger aria-label="Filter by year" className="h-10">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Years</SelectItem>
                {availableYears.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
              <SelectTrigger aria-label="Sort projects" className="h-10">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured Order</SelectItem>
                <SelectItem value="newest">Recently Updated</SelectItem>
                <SelectItem value="alphabetical">A – Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="Project categories">
          <button
            type="button"
            onClick={() => setCategory('All')}
            aria-pressed={category === 'All'}
            className={cn(
              'min-h-[34px] rounded-md border px-3 py-1 font-mono text-xs transition-colors',
              category === 'All'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
            )}
          >
            All Projects ({projects.length})
          </button>

          {availableCategories.map(([cat, count]) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={cn(
                'min-h-[34px] rounded-md border px-3 py-1 font-mono text-xs transition-colors',
                category === cat
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
              )}
            >
              {cat} ({count})
            </button>
          ))}
        </div>

        {/* Result summary & clear */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 font-mono text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="h-8 px-2 font-mono text-xs text-primary"
            >
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFlagship={false}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-card p-12 text-center">
          <p className="font-headline text-base font-semibold text-foreground">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try clearing your search query or adjusting the category, technology, or year filter.
          </p>
          <Button variant="outline" size="sm" onClick={resetFilters} className="mt-5">
            <RotateCcw className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
            Reset All Filters
          </Button>
        </div>
      )}
    </div>
  );
}
