import { Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { Progress } from './progress';

export interface StepperStep {
  label: string;
}

export interface StepperProps {
  steps: StepperStep[];
  /** 0-indexed. */
  currentStep: number;
  /** e.g. "Step 2 of 5" — built by the caller so the wording stays translated. */
  stepLabel: string;
  className?: string;
}

/**
 * Full numbered steps at sm+; a condensed "Step X of Y" + progress bar on
 * mobile, so the wizard stays legible at 360px without shrinking seven circles
 * onto one row.
 */
export function Stepper({ steps, currentStep, stepLabel, className }: StepperProps) {
  return (
    <div className={className}>
      <ol aria-label={stepLabel} className="hidden items-center gap-2 sm:flex">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          return (
            <li key={step.label} className="flex flex-1 items-center gap-2 last:flex-none">
              <div className="flex items-center gap-2">
                <span
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-sans text-sm font-semibold',
                    isCompleted && 'bg-success text-success-foreground',
                    isCurrent && 'bg-primary text-primary-foreground',
                    !isCompleted && !isCurrent && 'bg-muted text-muted-foreground',
                  )}
                >
                  {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
                </span>
                <span
                  className={cn(
                    'font-sans text-sm',
                    isCurrent ? 'font-semibold text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && <div className="h-px flex-1 bg-border" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-2 sm:hidden">
        <p className="font-sans text-sm font-semibold text-foreground">{stepLabel}</p>
        <Progress value={currentStep + 1} max={steps.length} aria-hidden="true" />
      </div>
    </div>
  );
}
