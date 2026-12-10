/**
 * 100-buyer concurrency oversell test calling the real CheckoutService.reserveInventoryInTx
 * against local PostgreSQL (DATABASE_URL).
 *
 * Usage (after `pnpm --filter @venuo/api build` and `prisma migrate deploy`):
 *   node apps/api/test/concurrency-oversell.mjs
 */
import assert from 'node:assert/strict';
import { PrismaClient } from '@prisma/client';
import { CheckoutService } from '../dist/checkout/checkout.service.js';

const prisma = new PrismaClient();
const checkoutService = new CheckoutService(prisma);

async function main() {
  const showId = `test-show-${Date.now()}`;
  const categoryId = `test-cat-${Date.now()}`;

  // Seed 5 tickets in a fresh show/category
  const user = await prisma.user.create({
    data: { phoneE164: `+237699${Math.floor(100000 + Math.random() * 899999)}`, displayName: 'Test Org' },
  });
  const org = await prisma.organizerProfile.create({
    data: { ownerUserId: user.id, slug: `org-${Date.now()}`, name: 'Test Org' },
  });
  const venue = await prisma.venue.create({
    data: { name: 'Test Venue', citySlug: 'bamenda', cityName: 'Bamenda' },
  });
  await prisma.cityShow.create({
    data: {
      id: showId,
      organizerId: org.id,
      venueId: venue.id,
      citySlug: 'bamenda',
      cityName: 'Bamenda',
      showSlug: `show-${Date.now()}`,
      title: 'Concurrency Test Show',
      artistName: 'Test Artist',
      startsAtUtc: new Date(Date.now() + 86400_000),
      doorsOpenUtc: new Date(Date.now() + 82800_000),
      heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    },
  });
  await prisma.ticketCategory.create({
    data: { id: categoryId, showId, name: 'Standard', priceXaf: 5000, capacity: 5, sold: 0, reserved: 0 },
  });

  const results = await Promise.allSettled(
    Array.from({ length: 100 }, (_, i) =>
      checkoutService.createOrder(
        {
          showId,
          holderName: `Buyer ${i}`,
          holderPhoneE164: `+237677${String(i).padStart(6, '0')}`,
          items: [{ categoryId, quantity: 1 }],
        },
        `idem-conc-${Date.now()}-${i}`,
      ),
    ),
  );

  const succeeded = results.filter((r) => r.status === 'fulfilled').length;
  const cat = await prisma.ticketCategory.findUniqueOrThrow({ where: { id: categoryId } });

  assert.equal(succeeded, 5, `Expected exactly 5 reservations, got ${succeeded}`);
  assert.equal(cat.reserved, 5, `Expected reserved === 5, got ${cat.reserved}`);
  assert.ok(cat.sold + cat.reserved <= cat.capacity, 'Oversell detected');

  console.log('PASS: 100 concurrent buyers -> exactly 5 reserved, 95 rejected, 0 oversell.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
