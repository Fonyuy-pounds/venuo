import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateOrderItemInput {
  categoryId: string;
  quantity: number;
}

export interface CreateOrderInput {
  showId: string;
  holderName: string;
  holderPhoneE164: string;
  holderEmail?: string;
  items: CreateOrderItemInput[];
}

@Injectable()
export class CheckoutService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Atomically reserves inventory inside an active Prisma transaction.
   * Throws 409 Conflict if any requested category lacks available capacity.
   */
  async reserveInventoryInTx(
    tx: Prisma.TransactionClient,
    showId: string,
    items: CreateOrderItemInput[],
  ): Promise<Array<{ categoryId: string; quantity: number; unitXaf: number }>> {
    if (items.length === 0) {
      throw new BadRequestException({ code: 'EMPTY_ITEMS', message: 'At least one item is required' });
    }

    const reservedLines: Array<{ categoryId: string; quantity: number; unitXaf: number }> = [];

    for (const item of items) {
      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        throw new BadRequestException({ code: 'INVALID_QUANTITY', message: 'Quantity must be a positive integer' });
      }

      const updatedCount = await tx.$executeRaw`
        UPDATE "TicketCategory"
        SET "reserved" = "reserved" + ${item.quantity}
        WHERE "id" = ${item.categoryId}
          AND "showId" = ${showId}
          AND "onSale" = true
          AND ("capacity" - "sold" - "reserved") >= ${item.quantity}
      `;

      if (updatedCount === 0) {
        throw new ConflictException({
          code: 'INSUFFICIENT_TICKETS',
          message: 'Not enough tickets available in the selected category',
        });
      }

      const category = await tx.ticketCategory.findUniqueOrThrow({
        where: { id: item.categoryId },
        select: { priceXaf: true, maxPerOrder: true },
      });

      if (item.quantity > category.maxPerOrder) {
        throw new BadRequestException({
          code: 'MAX_PER_ORDER_EXCEEDED',
          message: 'Requested quantity exceeds maximum per order',
        });
      }

      reservedLines.push({
        categoryId: item.categoryId,
        quantity: item.quantity,
        unitXaf: category.priceXaf,
      });
    }

    return reservedLines;
  }

  async createOrder(input: CreateOrderInput, idempotencyKey: string) {
    if (!idempotencyKey) {
      throw new BadRequestException({ code: 'MISSING_IDEMPOTENCY_KEY', message: 'Idempotency-Key header required' });
    }

    const existing = await this.prisma.idempotencyKey.findUnique({
      where: { key: idempotencyKey },
    });
    if (existing) {
      return existing.responseJson;
    }

    return this.prisma.$transaction(async (tx) => {
      const lines = await this.reserveInventoryInTx(tx, input.showId, input.items);
      const subtotalXaf = lines.reduce((sum, l) => sum + l.unitXaf * l.quantity, 0);

      const feeConfig = await tx.feeConfig.findFirst({
        where: { active: true },
        orderBy: { version: 'desc' },
      });
      const serviceFeeXaf = feeConfig
        ? Math.round((subtotalXaf * feeConfig.percentBps) / 10_000) + feeConfig.fixedXaf
        : 0;
      const totalXaf = subtotalXaf + serviceFeeXaf;

      const orderRef = `VNU-${Date.now().toString(36).toUpperCase()}`;
      const holdDurationSeconds = 600;
      const expiresAtUtc = new Date(Date.now() + holdDurationSeconds * 1000);

      const order = await tx.order.create({
        data: {
          orderRef,
          showId: input.showId,
          holderName: input.holderName,
          holderPhoneE164: input.holderPhoneE164,
          holderEmail: input.holderEmail,
          subtotalXaf,
          serviceFeeXaf,
          totalXaf,
          status: 'INITIATED',
          expiresAtUtc,
          items: { create: lines },
          reservations: {
            create: lines.map((l) => ({
              categoryId: l.categoryId,
              quantity: l.quantity,
              expiresAtUtc,
            })),
          },
        },
      });

      const response = {
        orderRef: order.orderRef,
        status: order.status,
        totalXaf: order.totalXaf,
        serviceFeeXaf: order.serviceFeeXaf,
        expiresAtUtc: order.expiresAtUtc.toISOString(),
        holdDurationSeconds,
      };

      await tx.idempotencyKey.create({
        data: {
          key: idempotencyKey,
          fingerprint: `${input.showId}:${subtotalXaf}`,
          responseJson: response,
        },
      });

      return response;
    });
  }
}
