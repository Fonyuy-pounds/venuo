'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Combobox, FormField } from '@venuo/ui';

const EVENT_OPTIONS = [{ value: 'show-bamenda-001', label: 'Kora Pulse — Sample Night 1' }];
const GATE_OPTIONS = [
  { value: 'gate-a', label: 'Gate A' },
  { value: 'gate-b', label: 'Gate B' },
  { value: 'gate-c', label: 'Gate C' },
];

const STORAGE_KEY = 'venuo-scanner-gate';

export interface ScannerGate {
  eventId: string;
  gateId: string;
}

/** Remembered for the session (§9.1) via sessionStorage — no backend session needed. */
export function GateSelect({ onSelected }: { onSelected: (gate: ScannerGate) => void }) {
  const t = useTranslations('scanner');
  const [eventId, setEventId] = useState<string | undefined>(EVENT_OPTIONS[0]?.value);
  const [gateId, setGateId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const gate = JSON.parse(saved) as ScannerGate;
      onSelected(gate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const confirm = () => {
    if (!eventId || !gateId) return;
    const gate: ScannerGate = { eventId, gateId };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(gate));
    onSelected(gate);
  };

  return (
    <div className="flex flex-col gap-4">
      <FormField id="scanner-event" label={t('selectEventLabel')}>
        <Combobox
          id="scanner-event"
          options={EVENT_OPTIONS}
          value={eventId}
          onChange={setEventId}
          noResultsLabel={t('notFoundTitle')}
        />
      </FormField>
      <FormField id="scanner-gate" label={t('selectGateLabel')}>
        <Combobox
          id="scanner-gate"
          options={GATE_OPTIONS}
          value={gateId}
          onChange={setGateId}
          noResultsLabel={t('notFoundTitle')}
        />
      </FormField>
      <Button onClick={confirm} disabled={!eventId || !gateId}>
        {t('startScanningAction')}
      </Button>
    </div>
  );
}

export function clearStoredGate() {
  sessionStorage.removeItem(STORAGE_KEY);
}
