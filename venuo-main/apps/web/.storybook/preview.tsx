import type { Preview } from '@storybook/react';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '../src/messages/en.json';
import frMessages from '../src/messages/fr.json';
import '../src/styles/globals.css';

const MESSAGES = {
  en: enMessages,
  fr: frMessages,
} as const;

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'VENUO surface theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light (Raffia Ivory)' },
          { value: 'dark', title: 'Dark (Ndop Indigo)' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Active UI locale',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'fr', title: 'Français (fr)' },
          { value: 'en', title: 'English (en)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    locale: 'fr',
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as 'light' | 'dark') ?? 'light';
      const locale = (context.globals.locale as 'en' | 'fr') ?? 'fr';

      return (
        <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="Africa/Douala">
          <div
            data-theme={theme}
            className="min-h-[200px] bg-background p-6 text-foreground antialiased"
          >
            <Story />
          </div>
        </NextIntlClientProvider>
      );
    },
  ],
  parameters: {
    a11y: {
      test: 'error',
    },
  },
};

export default preview;
