'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, Loader2 } from 'lucide-react';
import { collection, doc, getDoc, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { BlogPost } from '@/types';
import PortfolioShell from '@/components/shared/PortfolioShell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { personalConfig } from '@/data/personal';
import { baseUrl } from '@/lib/metadata';
import {
  estimateReadingTimeMinutes,
  formatDateSafe,
  sanitizeHtmlContent,
} from '@/lib/validation';

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;

    const loadPost = async () => {
      setIsLoading(true);
      try {
        const blogCol = collection(db, 'blog');
        const q = query(blogCol, where('slug', '==', slug), limit(1));
        const snap = await getDocs(q);

        let found: BlogPost | null = null;
        if (!snap.empty) {
          const d = snap.docs[0];
          const data = d.data();
          found = {
            id: d.id,
            slug: data.slug || d.id,
            title: data.title,
            date: data.date,
            excerpt: data.excerpt,
            content: data.content,
            category: data.category || 'professional',
            techCategory: data.techCategory,
          };
        } else {
          // Fallback: check by document ID
          const direct = await getDoc(doc(db, 'blog', slug));
          if (direct.exists()) {
            const data = direct.data();
            found = {
              id: direct.id,
              slug: data.slug || direct.id,
              title: data.title,
              date: data.date,
              excerpt: data.excerpt,
              content: data.content,
              category: data.category || 'professional',
              techCategory: data.techCategory,
            };
          }
        }

        if (active) setPost(found);

        // Fetch a couple of related articles
        const recentQ = query(blogCol, orderBy('date', 'desc'), limit(4));
        const recentSnap = await getDocs(recentQ);
        const others: BlogPost[] = recentSnap.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              slug: data.slug || d.id,
              title: data.title,
              date: data.date,
              excerpt: data.excerpt,
              content: data.content,
              category: data.category || 'professional',
              techCategory: data.techCategory,
            };
          })
          .filter((p) => p.slug !== slug)
          .slice(0, 2);

        if (active) setRelated(others);
      } catch (err) {
        console.error('Failed to load article:', err);
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadPost();
    return () => {
      active = false;
    };
  }, [slug]);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(`${baseUrl}/blog/${slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  if (isLoading) {
    return (
      <PortfolioShell>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-primary" aria-label="Loading article" />
        </div>
      </PortfolioShell>
    );
  }

  if (!post) {
    return (
      <PortfolioShell>
        <div className="container mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-headline text-2xl font-bold text-foreground">Article Not Found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The article you requested could not be located.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Writing
            </Link>
          </Button>
        </div>
      </PortfolioShell>
    );
  }

  const readingMins = estimateReadingTimeMinutes(post.content || post.excerpt || '');
  const cleanHtml = sanitizeHtmlContent(post.content || '');
  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: `${baseUrl}/blog/${post.slug}`,
    author: {
      '@type': 'Person',
      name: personalConfig.name,
      url: baseUrl,
    },
  };

  return (
    <PortfolioShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />

      <article className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-primary">
            Writing
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-foreground">{post.title}</span>
        </nav>

        <header className="border-b border-border pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted-foreground">
            <Badge variant="secondary" className="rounded-sm text-[11px] capitalize">
              {post.techCategory || post.category}
            </Badge>
            <time dateTime={post.date}>{formatDateSafe(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{readingMins} min read</span>
          </div>

          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs text-muted-foreground">
              By <span className="font-semibold text-foreground">{personalConfig.name}</span> · Computer Engineering & Cybersecurity Minor
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyShareLink}
              className="h-8 font-mono text-xs"
            >
              {copied ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5 text-primary" />
                  Link Copied
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5" />
                  Share Link
                </>
              )}
            </Button>
          </div>
        </header>

        <div
          className="prose dark:prose-invert mt-8 max-w-none leading-relaxed prose-headings:font-headline prose-a:text-primary"
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
        />

        {related.length > 0 && (
          <section className="mt-14 border-t border-border pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              More Writing
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50"
                >
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {formatDateSafe(r.date)}
                  </span>
                  <h3 className="mt-1 font-headline text-sm font-bold text-foreground hover:text-primary">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 border-t border-border pt-6">
          <Button asChild variant="outline" size="sm">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Articles
            </Link>
          </Button>
        </div>
      </article>
    </PortfolioShell>
  );
}
