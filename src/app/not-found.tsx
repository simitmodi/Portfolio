import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PortfolioShell from '@/components/shared/PortfolioShell';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <PortfolioShell>
      <div className="container mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          404 / Not Found
        </span>
        <h1 className="mt-2 font-headline text-3xl font-bold text-foreground sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          The route you requested does not exist or has moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">Browse Projects</Link>
          </Button>
        </div>
      </div>
    </PortfolioShell>
  );
}
