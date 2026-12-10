import type { Meta, StoryObj } from '@storybook/react';
import {
  ArtistCard,
  EventCard,
  OrganizerStatCard,
  ShowCard,
  TourCard,
} from '@/components/venuo/cards';

const meta: Meta = {
  title: 'VENUO/Cards',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const AllCards: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <EventCard
          title="Fonyuy Live — Bamenda Night 1"
          cityName="Bamenda"
          venueName="Bamenda Congress Hall"
          startsAtUtc="2026-12-12T19:00:00.000Z"
          startingPriceXaf={5000}
          imageUrl="/placeholders/show-hero-placeholder.svg"
          href="/fr/shows/bamenda/fonyuy-live-night-1"
          locale="fr"
          startingFromLabel="À partir de"
          ctaLabel="Acheter"
        />
        <TourCard
          title="Grassfields & Coast Tour 2026"
          artistName="Fonyuy"
          showsCount={4}
          showsLabel="concerts"
          dateRangeLabel="12–28 Déc 2026"
          imageUrl="/placeholders/show-hero-placeholder.svg"
          href="/fr/tours"
          ctaLabel="Voir la tournée"
        />
        <div className="flex flex-col gap-4">
          <ArtistCard
            name="Fonyuy"
            originCity="Bamenda"
            genre="Afro-Soul"
            imageUrl="/placeholders/show-hero-placeholder.svg"
            href="/fr/artists/fonyuy"
          />
          <OrganizerStatCard
            label="Billets vendus"
            value="1 248"
            helper="+18% cette semaine"
            icon="users"
          />
        </div>
      </div>

      <ShowCard
        cityName="Douala — Night 2"
        venueName="CanalOlympia Bessengue"
        startsAtUtc="2026-12-19T19:30:00.000Z"
        availabilityLabel="Disponible"
        available
        href="/fr/shows/douala/fonyuy-live-night-2"
        ctaLabel="Acheter des billets"
        locale="fr"
      />
    </div>
  ),
};
