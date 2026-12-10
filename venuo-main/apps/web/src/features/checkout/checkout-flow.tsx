'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Alert,
  Button,
  Card,
  CardContent,
  FormField,
  HoldTimer,
  Input,
  RadioGroup,
  RadioGroupItem,
  Stepper,
} from '@venuo/ui';
import { Caption, Heading, Price } from '@/components/venuo/typography';
import { PhoneInput } from '@/components/venuo/phone-input';
import { formatXAF, normalizeCameroonPhone } from '@/lib/format';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import { VenuoApiError } from '@/services/errors';
import type { AppLocale } from '@/i18n/routing';
import type { CityShow } from '@/types/api';

export interface CheckoutSelection {
  categoryId: string;
  categoryName: string;
  priceXaf: number;
  quantity: number;
}

const IS_MOCK_PAYMENT_PREVIEW = process.env.NEXT_PUBLIC_ENABLE_MSW !== 'false';

function getOrCreateIdempotencyKey(storageKey: string): string {
  if (typeof window !== 'undefined') {
    const existing = window.sessionStorage.getItem(storageKey);
    if (existing) return existing;
  }
  const generated =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `idem-${Date.now()}-${Math.random()}`;
  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem(storageKey, generated);
  }
  return generated;
}

export function CheckoutFlow({
  show,
  selection,
  locale,
  holdExpiresAtUtc,
  holdDurationSeconds = 600,
}: {
  show: CityShow;
  selection: CheckoutSelection[];
  locale: AppLocale;
  holdExpiresAtUtc?: string;
  holdDurationSeconds?: number;
}) {
  const t = useTranslations('checkout');
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [phone, setPhone] = useState('');
  const [phoneE164, setPhoneE164] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined);
  const [momoPhone, setMomoPhone] = useState('');
  const [momoPhoneE164, setMomoPhoneE164] = useState<string | null>(null);
  const [momoPhoneEdited, setMomoPhoneEdited] = useState(false);
  const [momoPhoneError, setMomoPhoneError] = useState<string | undefined>(undefined);
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'orange'>('momo');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const [conflictError, setConflictError] = useState(false);
  const [holdExpired, setHoldExpired] = useState(false);

  const subtotalXaf = selection.reduce((sum, item) => sum + item.priceXaf * item.quantity, 0);
  // Fees are never invented on the client; server-computed fees apply on OrderInitiation.
  const totalXaf = subtotalXaf;

  const idempotencyStorageKey = useMemo(() => {
    const serialized = selection.map((s) => `${s.categoryId}:${s.quantity}`).join(',');
    return `venuo:idem:${show.id}:${serialized}`;
  }, [show.id, selection]);

  const steps = [
    { label: t('stepReview') },
    { label: t('stepDetails') },
    { label: t('stepPayment') },
  ];

  const goNext = () => {
    if (step === 1) {
      // C9: Name & Phone required; Email optional (validate only if provided).
      const trimmedEmail = email.trim();
      const emailOk = trimmedEmail === '' || /\S+@\S+\.\S+/.test(trimmedEmail);
      setEmailError(emailOk ? undefined : t('emailInvalid'));
      setPhoneError(phoneE164 ? undefined : t('phoneInvalid'));
      if (!emailOk || !phoneE164) return;
      if (!momoPhoneEdited) {
        setMomoPhone(phone);
        setMomoPhoneE164(phoneE164);
      }
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const handlePay = async () => {
    const effectiveMomoE164 = momoPhoneE164 ?? normalizeCameroonPhone(momoPhone);
    if (!effectiveMomoE164) {
      setMomoPhoneError(t('phoneInvalid'));
      return;
    }
    setMomoPhoneError(undefined);
    setSubmitting(true);
    setSubmitError(undefined);
    setConflictError(false);
    try {
      const idempotencyKey = getOrCreateIdempotencyKey(idempotencyStorageKey);
      const order = await apiClient.createOrder(
        show.id,
        selection.map((item) => ({ categoryId: item.categoryId, quantity: item.quantity })),
        totalXaf,
        idempotencyKey,
      );
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(idempotencyStorageKey);
      }
      router.push(`/${locale}${routes.paymentStatus(order.orderRef)}`);
    } catch (err) {
      if (err instanceof VenuoApiError && err.kind === 'CONFLICT') {
        setConflictError(true);
        setSubmitError(t('conflictDescription'));
      } else {
        setSubmitError(t('paymentFailed'));
      }
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Stepper
        steps={steps}
        currentStep={step}
        stepLabel={t('stepLabel', { current: step + 1, total: steps.length })}
      />

      {holdExpiresAtUtc && (
        <Card>
          <CardContent className="pt-4">
            <HoldTimer
              expiresAtUtc={holdExpiresAtUtc}
              totalSeconds={holdDurationSeconds}
              label={t('ticketsHeldLabel')}
              expiredLabel={t('holdExpiredLabel')}
              onExpire={() => setHoldExpired(true)}
            />
          </CardContent>
        </Card>
      )}

      {conflictError && (
        <div className="flex flex-col gap-2">
          <Alert
            variant="destructive"
            title={t('conflictTitle')}
            description={t('conflictDescription')}
          />
          <Button
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={() => router.push(`/${locale}${routes.cityShow(show.citySlug, show.showSlug)}`)}
          >
            {t('backToSelection')}
          </Button>
        </div>
      )}

      {step === 0 && (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-5">
            <Heading as="h2">{t('reviewHeading')}</Heading>
            {show.organizerName && (
              <Caption>{t('organizerLabel', { name: show.organizerName })}</Caption>
            )}
            {selection.map((item) => (
              <div key={item.categoryId} className="flex items-center justify-between text-sm">
                <span className="text-foreground">
                  {item.quantity} × {item.categoryName}
                </span>
                <span className="tabular-nums text-muted-foreground">
                  {formatXAF(item.priceXaf * item.quantity, locale)}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-border pt-3 text-sm text-muted-foreground">
              <span>{t('subtotal')}</span>
              <span className="tabular-nums">{formatXAF(subtotalXaf, locale)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{t('serviceFee')}</span>
              <span>{t('serviceFeeBackendNote')}</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="font-sans text-base font-semibold text-foreground">{t('total')}</span>
              <Price>{formatXAF(totalXaf, locale)}</Price>
            </div>
            {show.refundPolicySummary && (
              <div className="rounded-[var(--radius-control)] border border-border bg-muted/50 p-3 text-xs text-muted-foreground">
                <p>{show.refundPolicySummary}</p>
              </div>
            )}
            <Button className="mt-2 w-full" onClick={goNext} disabled={holdExpired}>
              {t('reviewAction')}
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-5">
            <Heading as="h2">{t('detailsHeading')}</Heading>
            <FormField id="checkout-name" label={t('nameLabel')} required>
              <Input id="checkout-name" value={name} onChange={(e) => setName(e.target.value)} required />
            </FormField>
            <PhoneInput
              id="checkout-phone"
              label={t('phoneLabel')}
              hint={t('phoneHint')}
              error={phoneError}
              value={phone}
              onChange={(raw, normalized) => {
                setPhone(raw);
                setPhoneE164(normalized);
              }}
              required
            />
            <FormField id="checkout-email" label={t('emailOptionalLabel')} error={emailError}>
              <Input
                id="checkout-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={Boolean(emailError)}
              />
            </FormField>
            <div className="mt-2 flex gap-2">
              <Button variant="secondary" onClick={goBack}>
                {t('backAction')}
              </Button>
              <Button className="flex-1" onClick={goNext} disabled={!name.trim() || holdExpired}>
                {t('reviewAction')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-5">
            <Heading as="h2">{t('paymentMethodHeading')}</Heading>
            {IS_MOCK_PAYMENT_PREVIEW && (
              <Alert variant="info" description={t('mockPaymentNotice')} />
            )}
            <RadioGroup
              value={paymentMethod}
              onValueChange={(value) => setPaymentMethod(value as 'momo' | 'orange')}
              className="flex flex-col gap-3"
            >
              <label className="flex min-h-[var(--touch-target-min)] items-center gap-3 rounded-[var(--radius-control)] border border-border-strong px-3.5">
                <RadioGroupItem value="momo" id="pm-momo" />
                <span className="text-base text-foreground">{t('momoOption')}</span>
              </label>
              <label className="flex min-h-[var(--touch-target-min)] items-center gap-3 rounded-[var(--radius-control)] border border-border-strong px-3.5">
                <RadioGroupItem value="orange" id="pm-orange" />
                <span className="text-base text-foreground">{t('orangeOption')}</span>
              </label>
            </RadioGroup>
            <PhoneInput
              id="checkout-momo-phone"
              label={t('momoPhoneLabel')}
              hint={t('momoPhoneHint')}
              error={momoPhoneError}
              value={momoPhone}
              onChange={(raw, normalized) => {
                setMomoPhoneEdited(true);
                setMomoPhone(raw);
                setMomoPhoneE164(normalized);
              }}
              required
            />
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="font-sans text-base font-semibold text-foreground">{t('total')}</span>
              <Price>{formatXAF(totalXaf, locale)}</Price>
            </div>
            {show.refundPolicySummary && (
              <p className="text-xs text-muted-foreground">{show.refundPolicySummary}</p>
            )}
            {submitError && !conflictError && (
              <p role="alert" className="text-sm text-destructive">
                {submitError}
              </p>
            )}
            <div className="mt-2 flex gap-2">
              <Button variant="secondary" onClick={goBack} disabled={submitting}>
                {t('backAction')}
              </Button>
              <Button
                className="flex-1"
                onClick={handlePay}
                loading={submitting}
                disabled={holdExpired}
              >
                {t('payNow')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
