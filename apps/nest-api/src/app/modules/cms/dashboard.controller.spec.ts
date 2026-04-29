import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from '../../shared/services/dashboard.service';
import { DashboardController } from './dashboard.controller';

describe('DashboardController', () => {
  let controller: DashboardController;

  const service: Partial<DashboardService> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [
        DashboardController,
      ],
      providers: [
        {
          provide: DashboardService,
          useValue: service,
        },
      ]
    }).compile();

    controller = module.get<DashboardController>(DashboardController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
