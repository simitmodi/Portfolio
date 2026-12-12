import type { ReactNode } from 'react';
import SideNavigationBar from '@/components/shared/SideNavigationBar';
import MobileNavigationBar from '@/components/shared/MobileNavigationBar';
import Footer from '@/components/sections/Footer';

export default function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SideNavigationBar />
      <MobileNavigationBar />
      <div className="flex min-h-screen flex-col md:pl-56">
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
