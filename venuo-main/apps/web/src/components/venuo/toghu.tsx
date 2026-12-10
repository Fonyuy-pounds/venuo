import { cn } from '@venuo/ui';

/**
 * Toghu-inspired geometric divider.
 * Rule: Never place behind forms, prices, or body text.
 */
export function ToghuDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('w-full overflow-hidden py-2', className)}>
      <svg
        viewBox="0 0 320 12"
        className="h-3 w-full text-accent/70"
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
