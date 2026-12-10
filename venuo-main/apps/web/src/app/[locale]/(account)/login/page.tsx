'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Alert, Button, Card, CardContent, FormField, Input } from '@venuo/ui';
import { Body, Heading } from '@/components/venuo/typography';
import { routes } from '@/lib/routes';

export default function LoginPage() {
  const t = useTranslations('auth');
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/${locale}${routes.account()}`);
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardContent className="flex flex-col gap-5 pt-6">
        <div className="flex flex-col gap-1">
          <Heading as="h1">{t('loginTitle')}</Heading>
          <Body muted className="text-sm">
            {t('loginSubtitle')}
          </Body>
        </div>

        <Alert variant="info" description={t('mockAuthNotice')} />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FormField id="login-identifier" label={t('identifierLabel')} required>
            <Input
              id="login-identifier"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="+237 677 12 34 56"
              required
            />
          </FormField>

          <FormField id="login-password" label={t('passwordLabel')} required>
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormField>

          <div className="flex justify-end">
            <Link
              href={`/${locale}${routes.forgotPassword()}`}
              className="text-xs font-medium text-foreground underline"
            >
              {t('forgotPasswordLink')}
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={!identifier.trim() || !password}>
            {t('signInAction')}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          {t('noAccountPrompt')}{' '}
          <Link href={`/${locale}${routes.signup()}`} className="font-medium text-foreground underline">
            {t('createAccountLink')}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
