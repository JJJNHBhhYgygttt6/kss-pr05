import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, Res } from '@nestjs/common';
import type { Response } from 'express';
import { TicketsService, type CreateTicketInput } from './tickets.service.js';
import type { TicketStatus } from './ticket.model.js';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly tickets: TicketsService) {}
  @Get() findAll(@Query('status') status?: TicketStatus, @Query('authorId') authorId?: string) { return this.tickets.findAll({ ...(status ? { status } : {}), ...(authorId ? { authorId: Number(authorId) } : {}) }); }
  @Get(':ticketId') findOne(@Param('ticketId', ParseIntPipe) id: number) { return this.tickets.findOne(id); }
  @Post() async create(@Body() body: CreateTicketInput, @Res({ passthrough: true }) response: Response) { const ticket = await this.tickets.create(body); response.location(`/api/v1/tickets/${ticket.id}`); return ticket; }
  @Delete(':ticketId') async remove(@Param('ticketId', ParseIntPipe) id: number, @Res() response: Response) { await this.tickets.remove(id); response.status(204).send(); }
}
