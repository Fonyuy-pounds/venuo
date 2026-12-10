import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { Roles, RolesGuard } from '../common/guards/roles.guard';
import { TicketsService } from './tickets.service';

@Controller('tickets')
@UseGuards(RolesGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get(':ticketId')
  @Roles('CUSTOMER', 'ORGANIZER_OWNER', 'ADMIN_SUPER')
  async getTicket(
    @Param('ticketId') ticketId: string,
    @Req() req: { user?: { id: string } },
  ) {
    return this.ticketsService.getAuthorizedTicket(ticketId, req.user?.id);
  }

  @Post(':ticketId/check-in')
  @Roles('SCANNER_STAFF', 'ORGANIZER_OWNER', 'ORGANIZER_STAFF')
  async checkIn(
    @Param('ticketId') ticketId: string,
    @Body() body: { gateName: string },
    @Req() req: { user: { id: string } },
  ) {
    return this.ticketsService.checkInTicket(ticketId, body.gateName, req.user.id);
  }
}
