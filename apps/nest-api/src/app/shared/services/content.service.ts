import { Injectable, NotFoundException } from '@nestjs/common';
import { Content } from '../db-entities/content.entity';
import { ContentRepository } from '../repository/content.repository';

@Injectable()
export class ContentService {

  constructor(private readonly contentRepository: ContentRepository) { }

  async create(content: Content): Promise<Content | undefined> {
    return this.contentRepository.create(content);
  }

  async update(content: Content): Promise<Content | undefined> {
    return this.contentRepository.upsert(content);
  }

  async delete(contentId: string, siteId: string) {
    const content = await this.contentRepository.findOneByContentId(contentId);
    if (content) {
      return this.contentRepository.remove(contentId, siteId);
    }

    throw new NotFoundException('Item with id: ' + contentId + ' not found');
  }

  async getAll(): Promise<Content[]> {
    return this.contentRepository.findAll();
  }

  async getAllBySiteId(siteId: string): Promise<Content[]> {
    return this.contentRepository.getAllBySiteId(siteId);
  }

  async getAllBySiteNameAndSection(siteName: string, siteSection: string): Promise<Content[]> {
    return this.contentRepository.getAllBySiteNameAndSection(siteName, siteSection);
  }

  async findOneByContentId(contentId: string): Promise<Content | undefined> {
    return this.contentRepository.findOneByContentId(contentId);
  }
}
