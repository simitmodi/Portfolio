'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface AnimatedNameProps {
  text: string;
  className?: string;
}

const AnimatedName = ({ text, className }: AnimatedNameProps) => {
  return (
    <span className={cn('inline-block font-headline tracking-tight', className)}>
      {text}
    </span>
  );
};

export default AnimatedName;
