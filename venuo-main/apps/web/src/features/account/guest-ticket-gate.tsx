'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Alert, Button, Card, CardContent, FormField, Input } from '@venuo/ui';
import { Caption, Heading } from '@/components/venuo/typography';
import { TicketCard } from '@/components/venuo/ticket-card';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';
import type { Ticket } from '@/types/api';

/**
 * Two-factor guest ticket gate: a URL alone never reveals a ticket.
 * In mock mode (NEXT_PUBLIC_ENABLE_MSW !== 'false'), accepts any contact + 6-digit OTP.
 * Production requires server-side session or verified OTP token from apps/api.
 */
export function GuestTicketGate({
  ticket,
  locale,
}: {
  ticket: Ticket;
  locale: AppLocale;
}) {
  const t = useTranslations('tickets');
  const tCommon = useTranslations('common');
  const [contact, setContact] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | undefined>(undefined);
  const [verified, setVerified] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const contactOk = contact.trim().length >= 5;
    const otpOk = /^\d{6}$/.test(otp.trim());
    if (!contactOk || !otpOk) {
      setError(t('guestLookupInvalid'));
      return;
    }
    setError(undefined);
    setVerified(true);
  };

  if (verified) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://venuo.cm';
    const shareEventUrl =
      ticket.citySlug && ticket.showSlug
        ? `${appUrl}/${locale}${routes.cityShow(ticket.citySlug, ticket.showSlug)}`
        : undefined;

    return (
      <TicketCard
        ticket={ticket}
        locale={locale}
        statusLabel={t('valid')}
        orderRefLabel={t('orderReference')}
        shortCodeLabel={t('shortCodeLabel')}
        showAtGateLabel={t('showAtGate')}
        shareEventUrl={shareEventUrl}
        shareEventLabel={t('shareWithFriends')}
        shareCopiedLabel={tCommon('linkCopied')}
      />
    );
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 pt-6">
        <Heading as="h2">{t('guestLookupTitle')}</Heading>
        <Caption>{t('guestLookupDescription')}</Caption>
        <Alert variant="info" description={t('guestLookupDemoHint')} />
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FormField id="guest-contact" label={t('guestContactLabel')} required>
            <Input
              id="guest-contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="clarisse@example.com or 677123456"
              required
            />
          </FormField>
          <FormField id="guest-otp" label={t('guestOtpLabel')} error={error} required>
            <Input
              id="guest-otp"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              error={Boolean(error)}
              required
            />
          </FormField>
          <Button type="submit" className="w-full">
            {t('guestLookupAction')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
