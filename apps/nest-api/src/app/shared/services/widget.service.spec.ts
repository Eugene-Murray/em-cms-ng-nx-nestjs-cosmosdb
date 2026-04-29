import { Test, TestingModule } from '@nestjs/testing';
import { WidgetRepository } from '../repository/widget.repository';
import { WidgetService } from './widget.service';

describe('WidgetService', () => {
  let service: WidgetService;

  const repository: Partial<WidgetRepository> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WidgetService,
        {
          provide: WidgetRepository,
          useValue: repository,
        }
      ],
    }).compile();

    service = module.get<WidgetService>(WidgetService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
