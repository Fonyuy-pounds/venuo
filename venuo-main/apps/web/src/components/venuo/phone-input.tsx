'use client';

import * as React from 'react';
import { FormField, Input } from '@venuo/ui';
import { normalizeCameroonPhone } from '@/lib/format';

export interface PhoneInputProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (rawValue: string, normalizedE164: string | null) => void;
  required?: boolean;
  disabled?: boolean;
}

export function PhoneInput({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  required,
  disabled,
}: PhoneInputProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    onChange(raw, normalizeCameroonPhone(raw));
  };

  return (
    <FormField id={id} label={label} hint={hint} error={error} required={required}>
      <div className="flex items-stretch">
        <span
          aria-hidden="true"
          className="inline-flex min-h-[var(--touch-target-min)] items-center rounded-l-[var(--radius-control)] border border-r-0 border-border bg-muted px-3 font-sans text-sm font-semibold text-foreground tabular-nums"
        >
          +237
        </span>
        <Input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="677 12 34 56"
          value={value}
          onChange={handleChange}
          error={Boolean(error)}
          disabled={disabled}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className="rounded-l-none tabular-nums"
        />
      </div>
    </FormField>
  );
}
