import { Injectable, NotFoundException } from '@nestjs/common';
import { Dashboard } from '../db-entities/dashboard.entity';
import { DashboardRepository } from '../repository/dashboard.repository';
import { CreateUpdateDashboardDto } from '@em-cms/em-models';
import { Widget } from '../db-entities/widget.entity';

@Injectable()
export class DashboardService {
  constructor(private readonly dashboardRepository: DashboardRepository) {}

  async create(dashboard: CreateUpdateDashboardDto): Promise<Dashboard | undefined> {
    const createDashboard = { ...dashboard, widgets: dashboard.widgets?.map((widget) => new Widget(widget)) || [] };
    return this.dashboardRepository.create(new Dashboard(createDashboard));
  }

  async update(dashboard: CreateUpdateDashboardDto): Promise<Dashboard | undefined> {
    const updateDashboard = { ...dashboard, widgets: dashboard.widgets?.map((widget) => new Widget(widget)) || [] };
    const db = new Dashboard(updateDashboard);

    return this.dashboardRepository.upsert(db);
  }

  async delete(contentId: string, siteId: string) {
    const dashboard = await this.dashboardRepository.getBySiteId(siteId);
    if (dashboard) {
      return this.dashboardRepository.remove(contentId, siteId);
    }

    throw new NotFoundException('Item with id: ' + contentId + ' not found');
  }

  async getAll(): Promise<Dashboard[]> {
    return this.dashboardRepository.findAll();
  }

  async getBySiteId(siteId: string): Promise<Dashboard | undefined> {
    return this.dashboardRepository.getBySiteId(siteId);
  }

  async getBySiteName(siteName: string): Promise<Dashboard | undefined> {
    return this.dashboardRepository.getBySiteName(siteName);
  }
}
