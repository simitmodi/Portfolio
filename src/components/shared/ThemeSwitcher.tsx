'use client';

import { Moon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [animatePulse, setAnimatePulse] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDarkMode = mounted ? theme === 'dark' : false;

  const handleToggle = () => {
    toggleTheme();
    setAnimatePulse(true);
    setTimeout(() => setAnimatePulse(false), 500);
  };

  return (
    <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-2">
      <Label
        htmlFor="dark-mode-switch"
        className="flex cursor-pointer items-center gap-2 whitespace-nowrap font-mono text-xs text-muted-foreground"
      >
        <Moon className="h-3.5 w-3.5 flex-shrink-0 text-primary" aria-hidden="true" />
        <span>Dark Mode</span>
      </Label>
      <Switch
        id="dark-mode-switch"
        checked={isDarkMode}
        onCheckedChange={handleToggle}
        aria-label="Toggle dark mode"
        className={cn(animatePulse && 'animate-switch-on-pulse')}
      />
    </div>
  );
};

export default ThemeSwitcher;
