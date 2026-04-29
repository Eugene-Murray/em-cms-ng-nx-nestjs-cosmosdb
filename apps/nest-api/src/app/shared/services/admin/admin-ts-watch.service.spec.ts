import { Test, TestingModule } from '@nestjs/testing';
import { AdminSiteRepository } from '../../repository/admin/admin-site.repository';
import { AdminSiteService } from './admin-site.service';

describe('AdminTSWatchService', () => {
  let service: AdminSiteService;

  const repository: Partial<AdminSiteRepository> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdminSiteService,
        {
        provide: AdminSiteRepository,
        useValue: repository,
      },],
    }).compile();

    service = module.get<AdminSiteService>(AdminSiteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
