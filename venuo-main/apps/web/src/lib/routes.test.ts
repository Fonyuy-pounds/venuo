import { describe, expect, it } from 'vitest';
import { isReservedSlug, routes } from './routes';

describe('routes and reserved slug guard', () => {
  it('blocks all PRD reserved slugs for artists and organizers', () => {
    const reserved = [
      'en',
      'fr',
      'events',
      'tours',
      'shows',
      'artists',
      'organizers',
      'dashboard',
      'admin',
      'account',
      'checkout',
      'payment',
      'tickets',
      'api',
    ];
    for (const slug of reserved) {
      expect(isReservedSlug(slug)).toBe(true);
      expect(() => routes.artist(slug)).toThrow();
      expect(() => routes.organizerProfile(slug)).toThrow();
    }
  });

  it('builds decoupled city + showSlug URLs', () => {
    expect(routes.cityShow('bamenda', 'fonyuy-live-night-1')).toBe(
      '/shows/bamenda/fonyuy-live-night-1',
    );
  });
});
