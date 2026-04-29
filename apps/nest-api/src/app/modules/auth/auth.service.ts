import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../shared/repository/user.repository';
import { JwtService } from '@nestjs/jwt';
import { User } from '../../shared/db-entities/user.entity';
import { PasswordService } from './password.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly passwordService: PasswordService,
  ) {}

  async validateUser(email: string, pass: string): Promise<User | null> {
    const user = await this.userRepository.findOne(email);
    if (!user?.password) return null;
    const valid = await this.passwordService.verifyPassword(user.password, pass);
    if (valid) {
      return user;
    }
    return null;
  }

  async login(user: User) {
    const payload = { email: user.email, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
      loggedInUser: {
        siteId: user.siteId,
        siteName: user.siteName,
        userId: user.userId,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userRole: user.userRole
      },
    };
  }
}
