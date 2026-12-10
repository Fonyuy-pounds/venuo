import type { MetadataRoute } from 'next';

/**
 * PWA Web App Manifest (Decision D6).
 * Prepares the (scanner) route group for installable gate use; offline storage arrives in a later sprint.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VENUO Gate & Events',
    short_name: 'VENUO',
    description: 'Event discovery, ticketing, and gate scanning for Cameroon.',
    start_url: '/fr/scanner',
    display: 'standalone',
    background_color: '#17203F',
    theme_color: '#17203F',
    orientation: 'portrait',
    icons: [
      {
        src: '/placeholders/show-hero-placeholder.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
