import { Body, Controller, Headers, Post } from '@nestjs/common';
import { CheckoutService, type CreateOrderInput } from './checkout.service';

@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post('orders')
  async createOrder(
    @Body() body: CreateOrderInput,
    @Headers('idempotency-key') idempotencyKey: string,
  ) {
    return this.checkoutService.createOrder(body, idempotencyKey);
  }
}
