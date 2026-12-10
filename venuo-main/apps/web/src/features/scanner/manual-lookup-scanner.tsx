'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Alert, Button, FormField, Input } from '@venuo/ui';
import {
  ScannerResultScreen,
  type ScannerResultStatus,
} from '@/components/venuo/scanner-result-screen';
import { GateSelect, clearStoredGate, type ScannerGate } from './gate-select';
import { formatDoualaDate } from '@/lib/format';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

function useOnlineStatus() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    setOnline(navigator.onLine);
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);
  return online;
}

interface Result {
  status: ScannerResultStatus;
  holderName?: string;
  categoryName?: string;
  detailMessage?: string;
}

/**
 * Manual code lookup tool (not a camera scanner until BarcodeDetector benchmarking is approved).
 * Always-visible manual lookup is a required §9.1 fallback.
 */
export function ManualLookupScanner() {
  const t = useTranslations('scanner');
  const tTickets = useTranslations('tickets');
  const locale = useLocale() as AppLocale;
  const online = useOnlineStatus();
  const [gate, setGate] = useState<ScannerGate | null>(null);
  const [code, setCode] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [checkedInCount, setCheckedInCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pendingQueue, setPendingQueue] = useState<string[]>([]);
  const [justSynced, setJustSynced] = useState(false);

  const runLookup = async (ticketCode: string) => {
    try {
      const ticket = await apiClient.getTicket(ticketCode.trim());
      if (gate && ticket.showId && ticket.showId !== gate.eventId) {
        setResult({
          status: 'WRONG_SHOW',
          holderName: ticket.holderName,
          categoryName: ticket.categoryName,
          detailMessage: t('wrongShowDescription'),
        });
        return;
      }

      let detailMessage: string | undefined;
      if (ticket.status === 'ALREADY_SCANNED') {
        const time = ticket.scannedAtUtc
          ? formatDoualaDate(ticket.scannedAtUtc, locale, { hour: '2-digit', minute: '2-digit' }, ticket.timeZone)
          : '—';
        detailMessage = t('alreadyScannedAt', {
          time,
          gate: ticket.scannedGate ?? '—',
        });
      }

      setResult({
        status: ticket.status,
        holderName: ticket.holderName,
        categoryName: ticket.categoryName,
        detailMessage,
      });
      if (ticket.status === 'VALID') setCheckedInCount((c) => c + 1);
    } catch {
      setResult({ status: 'INVALID', detailMessage: t('notFoundDescription') });
    }
  };

  useEffect(() => {
    if (!online || pendingQueue.length === 0) return;
    const queued = [...pendingQueue];
    setPendingQueue([]);
    void (async () => {
      for (const queuedCode of queued) {
        await runLookup(queuedCode);
      }
      setJustSynced(true);
      setTimeout(() => setJustSynced(false), 4000);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online]);

  const handleLookup = async () => {
    if (!online) {
      setPendingQueue((q) => [...q, code.trim()]);
      setResult({
        status: 'OFFLINE_SAVED',
        detailMessage: t('offlineSavedDescription'),
      });
      setCode('');
      return;
    }
    setLoading(true);
    await runLookup(code);
    setLoading(false);
  };

  const statusLabel: Record<ScannerResultStatus, string> = {
    VALID: tTickets('valid'),
    INVALID: tTickets('invalid'),
    ALREADY_SCANNED: tTickets('alreadyScanned'),
    EXPIRED: tTickets('expired'),
    CANCELLED: tTickets('cancelled'),
    WRONG_SHOW: t('wrongShowTitle'),
    OFFLINE_SAVED: t('offlineSavedTitle'),
  };

  if (!gate) {
    return <GateSelect onSelected={setGate} />;
  }

  if (result) {
    return (
      <ScannerResultScreen
        status={result.status}
        headline={statusLabel[result.status]}
        holderName={result.holderName}
        categoryName={result.categoryName}
        detailMessage={result.detailMessage}
        scanNextLabel={t('scanNextLabel')}
        onScanNext={() => {
          setResult(null);
          setCode('');
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {!online && (
        <Alert variant="warning" description={t('offlineBanner', { count: pendingQueue.length })} />
      )}
      {justSynced && <Alert variant="success" description={t('syncedBanner')} />}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            clearStoredGate();
            setGate(null);
          }}
        >
          {t('changeGateAction')}
        </Button>
        <p className="text-sm text-muted-foreground">{t('checkedInCount', { count: checkedInCount })}</p>
      </div>
      <FormField id="scanner-code" label={t('manualLookupLabel')}>
        <Input
          id="scanner-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={t('ticketCodePlaceholder')}
          autoFocus
        />
      </FormField>
      <Button onClick={handleLookup} disabled={!code.trim()} loading={loading}>
        {t('lookupAction')}
      </Button>
    </div>
  );
}
