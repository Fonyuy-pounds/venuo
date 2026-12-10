'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  FormField,
  Input,
  RadioGroup,
  RadioGroupItem,
} from '@venuo/ui';
import { PhoneInput } from '@/components/venuo/phone-input';
import { Body, Caption, Heading } from '@/components/venuo/typography';
import { routes } from '@/lib/routes';

export default function OrganizerOnboardingPage() {
  const t = useTranslations('organizerOnboarding');
  const tCheckout = useTranslations('checkout');
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';

  const [orgName, setOrgName] = useState('');
  const [city, setCity] = useState('Bamenda');
  const [phone, setPhone] = useState('');
  const [phoneE164, setPhoneE164] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined);
  const [payoutMethod, setPayoutMethod] = useState<'momo' | 'orange' | 'bank'>('momo');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phoneE164) {
      setPhoneError(tCheckout('phoneInvalid'));
      return;
    }
    setPhoneError(undefined);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Heading as="h1">{t('title')}</Heading>
          <Body muted className="text-sm">
            {t('subtitle')}
          </Body>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Caption>{t('statusLabel')}</Caption>
          <Badge variant={submitted ? 'success' : 'outline'}>
            {submitted ? t('statusSubmitted') : t('statusPending')}
          </Badge>
        </div>
      </div>

      {submitted && <Alert variant="success" description={t('submittedMessage')} />}

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <FormField id="org-name" label={t('orgNameLabel')} required>
              <Input
                id="org-name"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="Nkom Sound Collective"
                required
              />
            </FormField>

            <FormField id="org-city" label={t('cityLabel')} required>
              <Input
                id="org-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </FormField>

            <PhoneInput
              id="org-phone"
              label={t('contactPhoneLabel')}
              error={phoneError}
              value={phone}
              onChange={(raw, normalized) => {
                setPhone(raw);
                setPhoneE164(normalized);
              }}
              required
            />

            <div className="flex flex-col gap-2">
              <Caption>{t('payoutMethodLabel')}</Caption>
              <RadioGroup
                value={payoutMethod}
                onValueChange={(v) => setPayoutMethod(v as 'momo' | 'orange' | 'bank')}
                className="flex flex-col gap-2"
              >
                <label className="flex min-h-[var(--touch-target-min)] items-center gap-3 rounded-[var(--radius-control)] border border-border-strong px-3.5">
                  <RadioGroupItem value="momo" id="payout-momo" />
                  <span className="text-sm text-foreground">{t('momoPayout')}</span>
                </label>
                <label className="flex min-h-[var(--touch-target-min)] items-center gap-3 rounded-[var(--radius-control)] border border-border-strong px-3.5">
                  <RadioGroupItem value="orange" id="payout-orange" />
                  <span className="text-sm text-foreground">{t('orangePayout')}</span>
                </label>
                <label className="flex min-h-[var(--touch-target-min)] items-center gap-3 rounded-[var(--radius-control)] border border-border-strong px-3.5">
                  <RadioGroupItem value="bank" id="payout-bank" />
                  <span className="text-sm text-foreground">{t('bankPayout')}</span>
                </label>
              </RadioGroup>
            </div>

            <Alert variant="warning" description={t('docsNotice')} />

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button type="submit" disabled={!orgName.trim() || submitted}>
                {t('submitAction')}
              </Button>
              <Button asChild variant="secondary">
                <Link href={`/${locale}${routes.organizerDashboard()}`}>
                  {tCheckout('backAction')}
                </Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
