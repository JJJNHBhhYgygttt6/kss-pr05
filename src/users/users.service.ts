import { Injectable, NotFoundException } from '@nestjs/common';
import { USERS_SEED } from './users.seed.js';
import type { User } from './user.model.js';

@Injectable()
export class UsersService {
  findAll(): User[] { return USERS_SEED.map((user) => ({ ...user })); }
  find(id: number): User | undefined { const user = USERS_SEED.find((item) => item.id === id); return user ? { ...user } : undefined; }
  findOne(id: number): User { const user = this.find(id); if (!user) throw new NotFoundException(`Користувача з id=${id} не знайдено`); return user; }
}
