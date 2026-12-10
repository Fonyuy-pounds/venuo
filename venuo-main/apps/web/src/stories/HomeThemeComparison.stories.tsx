import type { Meta, StoryObj } from '@storybook/react';
import { HomeHero } from '@/components/venuo/home-hero';
import { HomeDiscovery } from '@/features/home/home-discovery';
import { MOCK_HOME_DISCOVERY } from '@/services/mocks/fixtures';

const meta: Meta = {
  title: 'VENUO/Home Theme Comparison (Light vs Dark)',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

function HomeSlice({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div
      data-theme={theme}
      className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-border bg-background p-4 text-foreground"
    >
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {theme === 'light' ? 'Light Theme (Raffia Ivory #F7F1E5)' : 'Dark Theme (Ndop Indigo #17203F)'}
      </div>
      <HomeHero
        heroBadge="Bamenda (Launch City)"
        heroTitle="Live Cameroonian music, right now"
        heroSubtitle="Concerts, festivals, and cultural nights — booked in seconds."
        heroCtaLabel="Discover concerts"
        heroImageUrl="/placeholders/bamenda-concert-hero.png"
        heroImageAlt="Placeholder concert visual"
        placeholderNotice="Placeholder concert visual"
      />
      <HomeDiscovery featuredShows={MOCK_HOME_DISCOVERY.featuredShows} />
    </div>
  );
}

export const SideBySide: Story = {
  render: () => (
    <div className="grid gap-6 p-6 lg:grid-cols-2">
      <HomeSlice theme="light" />
      <HomeSlice theme="dark" />
    </div>
  ),
};
