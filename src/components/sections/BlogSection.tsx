'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Loader2 } from 'lucide-react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { BlogPost } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SectionTitle from '@/components/shared/SectionTitle';
import { estimateReadingTimeMinutes, formatDateSafe } from '@/lib/validation';

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchPosts = async () => {
      try {
        const postsCollection = collection(db, 'blog');
        const q = query(postsCollection, orderBy('date', 'desc'), limit(6));
        const querySnapshot = await getDocs(q);
        const fetched: BlogPost[] = querySnapshot.docs
          .map((doc) => {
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
          })
          .filter((post) => post.category === 'professional' || !post.category)
          .slice(0, 3);

        if (active) setPosts(fetched);
      } catch (error) {
        console.error('Error fetching latest writing:', error);
      } finally {
        if (active) setIsLoading(false);
      }
    };

    fetchPosts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="blog"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            number="10"
            subtitle="Notes on building desktop tools, systems engineering, AI workflows, and technical learning."
            className="mb-0"
          >
            Writing
          </SectionTitle>
          <div className="mb-8 md:mb-10">
            <Button asChild variant="outline" size="sm" className="h-10">
              <Link href="/blog">
                All Articles
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-40 items-center justify-center rounded-lg border border-border bg-card">
            <Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Loading articles" />
          </div>
        ) : posts.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {posts.map((post) => {
              const mins = estimateReadingTimeMinutes(post.content || post.excerpt || '');
              return (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary" className="rounded-sm font-mono text-[11px]">
                        {post.techCategory || (post.category === 'personal' ? 'Personal' : 'Engineering')}
                      </Badge>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {mins} min read
                      </span>
                    </div>

                    <h3 className="font-headline text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {formatDateSafe(post.date)}
                    </p>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-border/70 pt-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                    >
                      Read Article
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card p-10 text-center">
            <BookOpen className="mb-3 h-7 w-7 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">
              No published articles available at the moment.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link href="/blog">Visit Writing Archive</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
