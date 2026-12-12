import type { Metadata } from 'next';
import { personalConfig } from '@/data/personal';

export const baseUrl = personalConfig.site.domain;

export function buildPageMetadata({
  title,
  description,
  path = '/',
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const canonicalUrl = `${baseUrl}${path === '/' ? '' : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title,
      description,
      siteName: personalConfig.name,
      locale: 'en_IN',
      images: [
        {
          url: `${baseUrl}/profile.png`,
          width: 800,
          height: 800,
          alt: `${personalConfig.name} — ${personalConfig.role}`,
        },
      ],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: [`${baseUrl}/profile.png`],
    },
  };
}
