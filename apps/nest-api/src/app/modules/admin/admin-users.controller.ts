import { Body, Controller, Delete, Get, Param, Post, Put, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminUserService } from '../../shared/services/admin/admin-user.service';
import { User } from '../../shared/db-entities/user.entity';
import { IAdminCreateUserDto, IAdminGetAllUsersDto, IUser } from '@em-cms/em-models';
import { v4 as uuidv4 } from 'uuid';
import { PasswordService } from '../auth/password.service';

@Controller('admin/users')
@UseGuards(JwtAuthGuard)
export class AdminUsersController {

  constructor(private readonly adminUserService: AdminUserService, private readonly passwordService: PasswordService) { }

  @Post()
  async create(@Body() createUser: IAdminCreateUserDto): Promise<User | undefined> {
    const password = createUser.user.passwordString;
    if (!password) {
      throw new Error('Invalid Password');
    }
    createUser.user.userId = uuidv4();
    createUser.user.siteId = 'fcd34da2-0440-4dd6-ad06-999cf9231570';
    createUser.user.password = await this.passwordService.generateHashPassword(password);
    createUser.user.passwordString = undefined;
    return this.adminUserService.create(new User(createUser.user));
  }

  @Put()
  async update(@Body() updateUser: IAdminCreateUserDto): Promise<User | undefined> {
    const password = updateUser.user.passwordString;
    if (password) {
      updateUser.user.password = await this.passwordService.generateHashPassword(password);
      updateUser.user.passwordString = undefined;
    }
    return this.adminUserService.update(new User(updateUser.user));
  }

  @Delete(':userId')
  async delete(@Param('userId') userId: string): Promise<boolean> {
    return await this.adminUserService.delete(userId);
  }

  @Get()
  async findAll(): Promise<IAdminGetAllUsersDto> {
    return { users: (await this.adminUserService.getAll()).map(user => this.mapUserToIUser(user)) };
  }

  // TODO: user automapper
  mapUserToIUser(user: User): IUser {
    return {
      userId: user.userId,
      siteId: user.siteId,
      siteName: user.siteName,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      userRole: user.userRole,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}


