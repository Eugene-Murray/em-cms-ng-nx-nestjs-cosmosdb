import { Test, TestingModule } from '@nestjs/testing';
import { AdminUserRepository } from '../../repository/admin/admin-user.repository';
import { AdminUserService } from './admin-user.service';

describe('AdminUserService', () => {
  let service: AdminUserService;

  const repository: Partial<AdminUserRepository> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdminUserService,
        {
        provide: AdminUserRepository,
        useValue: repository,
      },],
    }).compile();

    service = module.get<AdminUserService>(AdminUserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
