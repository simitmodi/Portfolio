import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  number?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

const SectionTitle = ({
  children,
  number,
  subtitle,
  align = 'left',
  className,
  ...props
}: SectionTitleProps) => {
  return (
    <div
      className={cn(
        'mb-8 md:mb-10',
        align === 'center' ? 'text-center' : 'text-left'
      )}
    >
      {number && (
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-primary">
          {number} /
        </span>
      )}
      <h2
        className={cn(
          'font-headline text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl',
          className
        )}
        {...props}
      >
        {children}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
