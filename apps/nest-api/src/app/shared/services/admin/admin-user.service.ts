import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../../db-entities/user.entity';
import { AdminUserRepository } from '../../repository/admin/admin-user.repository';
import { IUser } from '@em-cms/em-models';

@Injectable()
export class AdminUserService {
    constructor(private readonly userRepository: AdminUserRepository) { }

    async create(user: IUser): Promise<User | undefined> {
        return this.userRepository.create(new User(user));
    }

    async update(user: User): Promise<User | undefined> {
      if (user.userId) {
        const existingUser = await this.userRepository.getByUserId(user.userId);
        if (existingUser) {
          existingUser.updatedAt = user.updatedAt;
          existingUser.email = user.email;
          existingUser.firstName = user.firstName;
          existingUser.lastName = user.lastName;
          existingUser.userRole = user.userRole;
          if (user.password) {
            existingUser.password = user.password;
          }
          return this.userRepository.upsert(existingUser);
        }
      }
      return undefined
    }

    async delete(userId: string): Promise<boolean>{
        const user = await this.userRepository.getByUserId(userId);
        if (user && user.id) {
            return this.userRepository.remove(user.id, user.siteId);
        }

        throw new NotFoundException('Item with id: ' + userId + ' not found');
    }

    async getAll(): Promise<User[]> {
        return this.userRepository.findAll();
    }

    // async getAllBySiteId(userId: string): Promise<User[]> {
    //     return this.userRepository.getAllBySiteId(userId);
    // }

    // async getByUserId(userId: string): Promise<User> {
    //     return this.userRepository.getByUserId(userId);
    // }

    // async getByUserEmail(email: string): Promise<User> {
    //     return this.userRepository.getByEmail(email);
    // }
}
