'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Alert, Button, Card, CardContent, FormField, Input } from '@venuo/ui';
import { Body, Heading } from '@/components/venuo/typography';
import { routes } from '@/lib/routes';

export default function ForgotPasswordPage() {
  const t = useTranslations('auth');
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/${locale}${routes.verifyOtp()}`);
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardContent className="flex flex-col gap-5 pt-6">
        <div className="flex flex-col gap-1">
          <Heading as="h1">{t('forgotTitle')}</Heading>
          <Body muted className="text-sm">
            {t('forgotSubtitle')}
          </Body>
        </div>

        <Alert variant="info" description={t('mockAuthNotice')} />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FormField id="forgot-identifier" label={t('identifierLabel')} required>
            <Input
              id="forgot-identifier"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="+237 677 12 34 56"
              required
            />
          </FormField>
          <Button type="submit" className="w-full" disabled={!identifier.trim()}>
            {t('sendCodeAction')}
          </Button>
        </form>

        <Link
          href={`/${locale}${routes.login()}`}
          className="text-center text-sm font-medium text-foreground underline"
        >
          {t('signInLink')}
        </Link>
      </CardContent>
    </Card>
  );
}
