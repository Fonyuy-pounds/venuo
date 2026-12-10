'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';
import { Button } from '@venuo/ui';
import type { AppLocale } from '@/i18n/routing';

export function LocaleSwitcher() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();

  const nextLocale: AppLocale = locale === 'fr' ? 'en' : 'fr';

  const handleSwitch = () => {
    const segments = pathname.split('/');
    if (segments[1] === 'fr' || segments[1] === 'en') {
      segments[1] = nextLocale;
      router.push(segments.join('/') || `/${nextLocale}`);
    } else {
      router.push(`/${nextLocale}${pathname}`);
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleSwitch}
      aria-label={t('switchLanguage')}
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span>{t('switchLanguage')}</span>
    </Button>
  );
}
