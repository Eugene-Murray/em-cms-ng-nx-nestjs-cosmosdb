import { Test, TestingModule } from '@nestjs/testing';
import { ContentService } from '../../shared/services/content.service';
import { ContentController } from './content.controller';

describe('ContentController', () => {
  let controller: ContentController;

  const service: Partial<ContentService> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContentController],
      providers: [
        {
          provide: ContentService,
          useValue: service,
        },
      ],
    }).compile();

    controller = module.get<ContentController>(ContentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
