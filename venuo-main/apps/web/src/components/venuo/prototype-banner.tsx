'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface PrototypeBannerProps {
  message: string;
}

const DISMISSAL_KEY = 'venuo:prototype-banner-dismissed';

export function PrototypeBanner({ message }: PrototypeBannerProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = typeof window !== 'undefined' ? localStorage.getItem(DISMISSAL_KEY) : null;
    if (!dismissed) setIsVisible(true);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    if (typeof window !== 'undefined') localStorage.setItem(DISMISSAL_KEY, 'true');
  };

  if (!isVisible) return null;

  return (
    <div role="status" aria-live="polite" className="relative border-b border-border bg-surface px-4 py-2 text-center text-xs font-medium text-muted-foreground">
      <span>{message}</span>
      <button onClick={handleDismiss} aria-label="Dismiss banner" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}