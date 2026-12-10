'use client';

import { useState, type FormEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Alert, Button, Card, CardContent, FormField, Input } from '@venuo/ui';
import { Body, Heading } from '@/components/venuo/typography';
import { routes } from '@/lib/routes';

export default function VerifyOtpPage() {
  const t = useTranslations('auth');
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';
  const router = useRouter();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>(undefined);
  const [verified, setVerified] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code.trim())) {
      setError(t('otpInvalid'));
      return;
    }
    setError(undefined);
    setVerified(true);
    setTimeout(() => {
      router.push(`/${locale}${routes.accountTickets()}`);
    }, 600);
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardContent className="flex flex-col gap-5 pt-6">
        <div className="flex flex-col gap-1">
          <Heading as="h1">{t('otpTitle')}</Heading>
          <Body muted className="text-sm">
            {t('otpSubtitle')}
          </Body>
        </div>

        <Alert variant="info" description={t('mockAuthNotice')} />
        {verified && <Alert variant="success" description={t('otpSuccess')} />}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FormField id="otp-code" label={t('otpLabel')} error={error} required>
            <Input
              id="otp-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              error={Boolean(error)}
              required
            />
          </FormField>
          <Button type="submit" className="w-full">
            {t('verifyAction')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
