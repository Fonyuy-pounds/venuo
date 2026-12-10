'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Alert, Button, Card, CardContent, FormField, Input, Switch } from '@venuo/ui';
import { PhoneInput } from '@/components/venuo/phone-input';
import { Body, Heading } from '@/components/venuo/typography';
import { routes } from '@/lib/routes';

export default function AccountProfilePage() {
  const t = useTranslations('accountPortal');
  const tAuth = useTranslations('auth');
  const tCommon = useTranslations('common');
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';

  const [displayName, setDisplayName] = useState('Talla Mireille');
  const [phone, setPhone] = useState('677123456');
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [emailReceipts, setEmailReceipts] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Heading as="h1">{t('profileTitle')}</Heading>
          <Body muted className="text-sm">
            {t('profileSubtitle')}
          </Body>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/${locale}${routes.accountTickets()}`}>{t('myTicketsLink')}</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href={`/${locale}${routes.accountOrders()}`}>{t('myOrdersLink')}</Link>
          </Button>
        </div>
      </div>

      <Alert variant="info" description={tAuth('mockAuthNotice')} />
      {saved && <Alert variant="success" description={t('saveSuccess')} />}

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <FormField id="account-name" label={t('displayNameLabel')} required>
              <Input
                id="account-name"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  setSaved(false);
                }}
                required
              />
            </FormField>

            <PhoneInput
              id="account-phone"
              label={t('phoneLabel')}
              value={phone}
              onChange={(raw) => {
                setPhone(raw);
                setSaved(false);
              }}
              required
            />

            <div className="flex items-center justify-between rounded-[var(--radius-control)] border border-border p-3">
              <label htmlFor="pref-sms" className="text-sm font-medium text-foreground">
                {t('smsAlertsLabel')}
              </label>
              <Switch
                id="pref-sms"
                checked={smsAlerts}
                onCheckedChange={(val) => {
                  setSmsAlerts(val);
                  setSaved(false);
                }}
              />
            </div>

            <div className="flex items-center justify-between rounded-[var(--radius-control)] border border-border p-3">
              <label htmlFor="pref-email" className="text-sm font-medium text-foreground">
                {t('emailReceiptsLabel')}
              </label>
              <Switch
                id="pref-email"
                checked={emailReceipts}
                onCheckedChange={(val) => {
                  setEmailReceipts(val);
                  setSaved(false);
                }}
              />
            </div>

            <Button type="submit" className="w-fit">
              {tCommon('save')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
