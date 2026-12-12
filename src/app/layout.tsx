import type { Metadata } from 'next';
import { Geist, Geist_Mono, Roboto_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { personalConfig } from '@/data/personal';
import { buildPageMetadata } from '@/lib/metadata';

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-roboto-mono',
  display: 'swap',
});

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: personalConfig.site.title,
    description: personalConfig.site.description,
    path: '/',
  }),
  metadataBase: new URL(personalConfig.site.domain),
  keywords: [
    'Simit Modi',
    'Software Engineer',
    'AI Engineering',
    'AI Workflow Automation',
    'Desktop Application Development',
    'Cybersecurity',
    'Java Development',
    'Python Development',
    'Systems Engineering',
    'Computer Engineering',
    'Ahmedabad',
    'Gujarat Technological University',
  ],
  authors: [{ name: personalConfig.name, url: personalConfig.site.domain }],
  creator: personalConfig.name,
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    if (localStorage.getItem('isHighContrast') === 'true') {
      document.documentElement.classList.add('high-contrast');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalConfig.name,
    url: personalConfig.site.domain,
    email: `mailto:${personalConfig.contact.email}`,
    jobTitle: personalConfig.role,
    address: {
      '@type': 'PostalAddress',
      addressLocality: personalConfig.location.city,
      addressRegion: personalConfig.location.state,
      addressCountry: 'IN',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'SAL Institute of Technology and Engineering Research (Gujarat Technological University)',
    },
    knowsAbout: [
      'Artificial Intelligence Workflows',
      'Desktop Application Development',
      'Cybersecurity',
      'Java',
      'Python',
      'FastAPI',
      'Systems Engineering',
    ],
    sameAs: [
      personalConfig.contact.github,
      personalConfig.contact.linkedin,
      personalConfig.contact.instagram,
    ],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${personalConfig.name} — Software Engineering Portfolio`,
    url: personalConfig.site.domain,
    description: personalConfig.site.description,
    author: {
      '@type': 'Person',
      name: personalConfig.name,
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${robotoMono.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
