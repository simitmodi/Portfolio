'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen, Loader2, Search } from 'lucide-react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { BlogPost } from '@/types';
import PortfolioShell from '@/components/shared/PortfolioShell';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { estimateReadingTimeMinutes, formatDateSafe } from '@/lib/validation';

export default function BlogIndexClient() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'professional' | 'personal'>('all');

  useEffect(() => {
    let active = true;
    const fetchAll = async () => {
      try {
        const q = query(collection(db, 'blog'), orderBy('date', 'desc'));
        const snap = await getDocs(q);
        const list: BlogPost[] = snap.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            slug: data.slug || doc.id,
            title: data.title,
            date: data.date,
            excerpt: data.excerpt,
            content: data.content,
            category: data.category || 'professional',
            techCategory: data.techCategory,
            createdAt: data.createdAt,
          };
        });
        if (active) setPosts(list);
      } catch (err) {
        console.error('Error loading blog posts:', err);
      } finally {
        if (active) setIsLoading(false);
      }
    };

    fetchAll();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      if (categoryFilter !== 'all' && post.category !== categoryFilter) return false;
      if (q) {
        const hay = `${post.title} ${post.excerpt} ${post.techCategory || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, search, categoryFilter]);

  return (
    <PortfolioShell>
      <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-primary">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Writing</span>
        </nav>

        <header className="mb-8 border-b border-border pb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            Technical Notes & Reflections
          </span>
          <h1 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Writing
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Articles on software engineering, desktop tools, networking, cybersecurity coursework, and lessons from building projects.
          </p>
        </header>

        <div className="mb-8 flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="h-10 pl-9"
            />
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="Article categories">
            {(['all', 'professional', 'personal'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                aria-pressed={categoryFilter === cat}
                className={cn(
                  'min-h-[36px] rounded-md border px-3 py-1 font-mono text-xs capitalize transition-colors',
                  categoryFilter === cat
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center rounded-lg border border-border bg-card">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((post) => {
              const mins = estimateReadingTimeMinutes(post.content || post.excerpt || '');
              return (
                <article
                  key={post.slug}
                  className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted-foreground">
                    <Badge variant="secondary" className="rounded-sm text-[11px] capitalize">
                      {post.techCategory || post.category}
                    </Badge>
                    <span>{formatDateSafe(post.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{mins} min read</span>
                  </div>
                  <h2 className="font-headline text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                  >
                    Read Full Article
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card p-12 text-center">
            <BookOpen className="mb-3 h-7 w-7 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No matching articles found.</p>
          </div>
        )}
      </div>
    </PortfolioShell>
  );
}
