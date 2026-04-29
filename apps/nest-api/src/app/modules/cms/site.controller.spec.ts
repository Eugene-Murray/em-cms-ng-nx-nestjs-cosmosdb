import { Test, TestingModule } from '@nestjs/testing';
import { SiteService } from '../../shared/services/site.service';
import { SiteController } from './site.controller';

describe('SiteController', () => {
  let controller: SiteController;

  const service: Partial<SiteService> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SiteController],
      providers: [
        {
          provide: SiteService,
          useValue: service,
        },
      ]
    }).compile();

    controller = module.get<SiteController>(SiteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
