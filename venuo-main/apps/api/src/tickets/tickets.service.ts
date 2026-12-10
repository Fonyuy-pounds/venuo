import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  async getAuthorizedTicket(ticketId: string, requesterUserId?: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      include: { order: true, category: true, checkIn: true },
    });

    if (!ticket) {
      throw new NotFoundException({ code: 'TICKET_NOT_FOUND', message: 'Ticket not found' });
    }

    if (!requesterUserId || (ticket.order.userId && ticket.order.userId !== requesterUserId)) {
      throw new ForbiddenException({
        code: 'TICKET_ACCESS_DENIED',
        message: 'Authenticated owner or verified guest OTP session required',
      });
    }

    return ticket;
  }

  async checkInTicket(ticketId: string, gateName: string, staffUserId: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      include: { checkIn: true },
    });

    if (!ticket) {
      throw new NotFoundException({ code: 'TICKET_NOT_FOUND', message: 'Ticket not found' });
    }

    if (ticket.status !== 'VALID') {
      return { status: ticket.status };
    }

    if (ticket.checkIn) {
      return {
        status: 'ALREADY_SCANNED',
        scannedAtUtc: ticket.checkIn.scannedAtUtc.toISOString(),
        scannedGate: ticket.checkIn.gateName,
      };
    }

    try {
      const checkIn = await this.prisma.$transaction(async (tx) => {
        const created = await tx.checkIn.create({
          data: { ticketId, gateName, scannedById: staffUserId },
        });
        await tx.ticket.update({
          where: { id: ticketId },
          data: { status: 'ALREADY_SCANNED' },
        });
        return created;
      });

      return {
        status: 'VALID',
        scannedAtUtc: checkIn.scannedAtUtc.toISOString(),
        scannedGate: checkIn.gateName,
      };
    } catch {
      const existing = await this.prisma.checkIn.findUnique({ where: { ticketId } });
      return {
        status: 'ALREADY_SCANNED',
        scannedAtUtc: existing?.scannedAtUtc.toISOString(),
        scannedGate: existing?.gateName,
      };
    }
  }
}
