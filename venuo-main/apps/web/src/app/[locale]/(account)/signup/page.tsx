'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Alert, Button, Card, CardContent, FormField, Input } from '@venuo/ui';
import { PhoneInput } from '@/components/venuo/phone-input';
import { Body, Heading } from '@/components/venuo/typography';
import { routes } from '@/lib/routes';

export default function SignupPage() {
  const t = useTranslations('auth');
  const tCheckout = useTranslations('checkout');
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneE164, setPhoneE164] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phoneE164) {
      setPhoneError(tCheckout('phoneInvalid'));
      return;
    }
    setPhoneError(undefined);
    router.push(`/${locale}${routes.verifyOtp()}`);
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardContent className="flex flex-col gap-5 pt-6">
        <div className="flex flex-col gap-1">
          <Heading as="h1">{t('signupTitle')}</Heading>
          <Body muted className="text-sm">
            {t('signupSubtitle')}
          </Body>
        </div>

        <Alert variant="info" description={t('mockAuthNotice')} />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FormField id="signup-name" label={t('fullNameLabel')} required>
            <Input
              id="signup-name"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </FormField>

          <PhoneInput
            id="signup-phone"
            label={t('phoneLabel')}
            error={phoneError}
            value={phone}
            onChange={(raw, normalized) => {
              setPhone(raw);
              setPhoneE164(normalized);
            }}
            required
          />

          <FormField id="signup-email" label={t('emailOptionalLabel')}>
            <Input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>

          <FormField id="signup-password" label={t('passwordLabel')} required>
            <Input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormField>

          <Button type="submit" className="w-full" disabled={!fullName.trim() || !password}>
            {t('createAccountAction')}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          {t('hasAccountPrompt')}{' '}
          <Link href={`/${locale}${routes.login()}`} className="font-medium text-foreground underline">
            {t('signInLink')}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
