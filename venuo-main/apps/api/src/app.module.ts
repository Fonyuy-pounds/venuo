import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { CheckoutController } from './checkout/checkout.controller';
import { CheckoutService } from './checkout/checkout.service';
import { TicketsController } from './tickets/tickets.controller';
import { TicketsService } from './tickets/tickets.service';

@Module({
  controllers: [CheckoutController, TicketsController],
  providers: [PrismaService, CheckoutService, TicketsService],
})
export class AppModule {}
