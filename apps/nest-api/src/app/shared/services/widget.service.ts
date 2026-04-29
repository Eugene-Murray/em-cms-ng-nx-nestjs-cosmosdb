import { Injectable, NotFoundException } from '@nestjs/common';
import { Widget } from '../db-entities/widget.entity';
import { WidgetRepository } from '../repository/widget.repository';
import { CreateUpdateWidgetDto } from '@em-cms/em-models';

@Injectable()
export class WidgetService {
  constructor(private readonly widgetRepository: WidgetRepository) {}

  async create(widget: CreateUpdateWidgetDto): Promise<Widget | undefined> {
    return this.widgetRepository.create(new Widget(widget));
  }

  async update(widget: CreateUpdateWidgetDto): Promise<Widget | undefined> {
    return this.widgetRepository.upsert(new Widget(widget));
  }

  async delete(contentId: string, siteId: string) {
    const widget = await this.widgetRepository.getBySiteId(siteId);
    if (widget) {
      return this.widgetRepository.remove(contentId, siteId);
    }

    throw new NotFoundException('Item with id: ' + contentId + ' not found');
  }

  async getAll(): Promise<Widget[]> {
    return this.widgetRepository.findAll();
  }

  async getBySiteId(siteId: string): Promise<Widget | undefined> {
    return this.widgetRepository.getBySiteId(siteId);
  }

  async getBySiteName(siteName: string): Promise<Widget | undefined> {
    return this.widgetRepository.getBySiteName(siteName);
  }
}
