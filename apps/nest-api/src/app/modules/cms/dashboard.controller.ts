import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { Dashboard } from '../../shared/db-entities/dashboard.entity';
import { DashboardService } from '../../shared/services/dashboard.service';
import { v4 as uuidv4 } from 'uuid';
import { CreateUpdateDashboardDto } from '@em-cms/em-models';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Post()
  async create(
    @Body() createDashboard: CreateUpdateDashboardDto
  ): Promise<Dashboard | undefined> {
    createDashboard.dashboardId = uuidv4();
    return this.dashboardService.create(createDashboard);
  }

  @Put()
  async update(
    @Body() updateDashboard: CreateUpdateDashboardDto
  ): Promise<Dashboard | undefined> {
    let response = undefined;
    try {
      response = this.dashboardService.update(updateDashboard);
    }
    catch (error)
      {
        console.log('Error updating dashboard: ', error);
      }

    return response;
  }

  @Get()
  async findAll(): Promise<Dashboard[]> {
    return this.dashboardService.getAll();
  }

  @Get(':siteId')
  async findBySiteId(@Param('siteId') siteId: string): Promise<Dashboard | undefined> {
    return this.dashboardService.getBySiteId(siteId);
  }

  @Get(':siteName')
  async findBySiteName(@Param('siteName') siteName: string): Promise<Dashboard | undefined> {
    return this.dashboardService.getBySiteName(siteName);
  }
}
