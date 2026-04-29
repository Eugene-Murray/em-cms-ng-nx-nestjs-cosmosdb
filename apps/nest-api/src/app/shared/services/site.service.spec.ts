import { Test, TestingModule } from '@nestjs/testing';
import { SiteRepository } from '../repository/site.repository';
import { SiteService } from './site.service';

describe('SiteService', () => {
  let service: SiteService;

  const repository: Partial<SiteRepository> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SiteService,
        {
          provide: SiteRepository,
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<SiteService>(SiteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
