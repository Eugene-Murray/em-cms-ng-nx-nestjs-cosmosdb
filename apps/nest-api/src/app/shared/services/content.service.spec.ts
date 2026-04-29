import { Test, TestingModule } from '@nestjs/testing';
import { ContentRepository } from '../repository/content.repository';
import { ContentService } from './content.service';

describe('ContentService', () => {
  let service: ContentService;

  const repository: Partial<ContentRepository> = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ContentService,
        {
          provide: ContentRepository,
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<ContentService>(ContentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
