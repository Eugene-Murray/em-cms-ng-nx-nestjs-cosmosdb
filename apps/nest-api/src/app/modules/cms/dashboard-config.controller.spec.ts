import { Test, TestingModule } from '@nestjs/testing';
import { DashboardConfigController } from './dashboard-config.controller';

describe('DashboardConfigController', () => {
  let controller: DashboardConfigController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DashboardConfigController],
    }).compile();

    controller = module.get<DashboardConfigController>(DashboardConfigController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
