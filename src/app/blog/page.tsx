import BlogIndexClient from '@/components/blog/BlogIndexClient';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata({
  title: 'Writing & Technical Articles | Simit Modi',
  description:
    'Technical writing and personal engineering reflections by Simit Modi on software engineering, AI workflows, desktop tools, and computer science.',
  path: '/blog',
});

export default function BlogIndexPage() {
  return <BlogIndexClient />;
}
