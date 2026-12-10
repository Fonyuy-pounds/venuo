import { cn } from '@venuo/ui';

/**
 * Toghu-inspired geometric divider.
 * Rule: Never place behind forms, prices, or body text.
 */
export function ToghuDivider({
  className,
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  // On dark surfaces: Gold at 70% opacity (allowed per §4.1.9 point 7)
  // On light surfaces: Stone at 40% opacity (subtle, doesn't compete with content)
  const colorClass = variant === 'dark' ? 'text-accent/70' : 'text-stone-600/40';

  return (
    <div aria-hidden="true" className={cn('w-full overflow-hidden py-2', className)}>
      <svg
        viewBox="0 0 320 12"
        className={cn('h-3 w-full', colorClass)}
        preserveAspectRatio="none"
        fill="none"
      >
        <pattern id="toghu-diamonds" width="24" height="12" patternUnits="userSpaceOnUse">
          <path
            d="M12 1L22 6L12 11L2 6Z"
            stroke="currentColor"
            strokeWidth="1.25"
            fill="none"
          />
          <circle cx="12" cy="6" r="1.5" fill="currentColor" />
        </pattern>
        <rect width="320" height="12" fill="url(#toghu-diamonds)" />
      </svg>
    </div>
  );
}

/**
 * Toghu-inspired hero edge — for the bottom of hero sections.
 * Uses a stepped border pattern inspired by Grassfields architecture.
 */
export function ToghuHeroEdge({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('w-full overflow-hidden', className)}>
      <svg
        viewBox="0 0 320 20"
        className="h-5 w-full text-accent/50"
        preserveAspectRatio="none"
        fill="none"
      >
        <pattern id="toghu-steps" width="40" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M0 20 L0 15 L10 15 L10 10 L20 10 L20 5 L30 5 L30 0 L40 0"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
        </pattern>
        <rect width="320" height="20" fill="url(#toghu-steps)" />
      </svg>
    </div>
  );
}

/**
 * Perforated ticket edge with subtle Toghu geometry.
 */
export function ToghuTicketEdge({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('relative flex items-center py-1', className)}>
      <span className="-ml-3 h-5 w-5 rounded-full border border-border bg-background" />
      <div className="mx-2 flex-1 border-t-2 border-dashed border-border" />
      <span className="-mr-3 h-5 w-5 rounded-full border border-border bg-background" />
    </div>
  );
}