import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google';

export const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-body-display',
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-body-sans',
  weight: ['400', '500', '600', '700'],
});
