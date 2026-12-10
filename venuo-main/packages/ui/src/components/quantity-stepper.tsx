import { Minus, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './button';

export interface QuantityStepperProps {
  value: number;
  /** Server-derived availability — this component never assumes stock (§6.4). */
  max: number;
  min?: number;
  onChange: (next: number) => void;
  decreaseLabel: string;
  increaseLabel: string;
  disabled?: boolean;
  className?: string;
}

export function QuantityStepper({
  value,
  max,
  min = 0,
  onChange,
  decreaseLabel,
  increaseLabel,
  disabled = false,
  className,
}: QuantityStepperProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={disabled || value <= min}
        aria-label={decreaseLabel}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </Button>
      <span
        aria-live="polite"
        className="min-w-8 text-center font-sans text-base font-semibold tabular-nums"
      >
        {value}
      </span>
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={disabled || value >= max}
        aria-label={increaseLabel}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
