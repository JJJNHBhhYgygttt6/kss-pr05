import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { TICKETS_SEED } from './tickets.seed.js';
import type { Ticket } from './ticket.model.js';
import { TicketsRepository } from './tickets.repository.js';

@Injectable()
export class InMemoryTicketsRepository extends TicketsRepository implements OnModuleInit {
  private readonly logger = new Logger(InMemoryTicketsRepository.name);
  private readonly tickets = new Map<number, Ticket>();
  onModuleInit(): void { for (const ticket of TICKETS_SEED) this.tickets.set(ticket.id, { ...ticket, tags: [...ticket.tags] }); this.logger.log(`Завантажено заявок: ${this.tickets.size}`); }
  async findAll(filter: Partial<Pick<Ticket, 'status' | 'authorId'>> = {}): Promise<Ticket[]> {
    return [...this.tickets.values()].filter((t) => (filter.status === undefined || t.status === filter.status) && (filter.authorId === undefined || t.authorId === filter.authorId)).map((t) => ({ ...t, tags: [...t.tags] }));
  }
  async findById(id: number): Promise<Ticket | undefined> { const t = this.tickets.get(id); return t ? { ...t, tags: [...t.tags] } : undefined; }
  async create(data: Omit<Ticket, 'id'>): Promise<Ticket> { const id = Math.max(0, ...this.tickets.keys()) + 1; const t = { ...data, id, tags: [...data.tags] }; this.tickets.set(id, t); return { ...t, tags: [...t.tags] }; }
  async remove(id: number): Promise<boolean> { return this.tickets.delete(id); }
}
