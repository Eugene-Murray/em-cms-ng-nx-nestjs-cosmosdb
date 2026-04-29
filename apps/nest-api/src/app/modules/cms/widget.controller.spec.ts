import { Test, TestingModule } from '@nestjs/testing';
import { WidgetService } from '../../shared/services/widget.service';
import { WidgetController } from './widget.controller';

describe('WidgetController', () => {
  let controller: WidgetController;

  const service: Partial<WidgetService> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WidgetController],
      providers: [
        {
          provide: WidgetService,
          useValue: service,
        },
      ]
    }).compile();

    controller = module.get<WidgetController>(WidgetController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
