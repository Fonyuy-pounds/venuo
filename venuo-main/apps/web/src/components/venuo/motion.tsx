'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@venuo/ui';

/**
 * Lightweight, GPU-composited scroll reveal for 1-2 key sections on public discovery pages.
 * Never use on checkout forms or gate scanner screens.
 * Respects prefers-reduced-motion via CSS (.venuo-enter).
 */
export function RevealOnScroll({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(visible ? 'venuo-enter' : 'opacity-0', className)}
    >
      {children}
    </div>
  );
}
