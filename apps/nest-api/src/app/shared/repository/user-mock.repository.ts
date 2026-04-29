import { Injectable } from '@nestjs/common';

export type User = any;

@Injectable()
export class UserMockRepository {
  private readonly users: User[];

  constructor() {
    this.users = [
      {
        userId: 1,
        username: 'eugene.murray@outlook.com',
        password: 'password',
        roles: ['admin'],
      },
      {
        userId: 2,
        username: 'eugene.murray@gmail.com',
        password: 'password',
        roles: ['fulluser'],
      },
      {
        userId: 3,
        username: 'test@test.com',
        password: 'password',
        roles: ['freeuser'],
      },
    ];
  }

  async findOne(username: string): Promise<User | undefined> {
    return this.users.find(user => user.username === username);
  }
}
