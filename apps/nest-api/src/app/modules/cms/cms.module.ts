import { Module } from '@nestjs/common';
import { ContentRepository } from '../../shared/repository/content.repository';
import { ContentService } from '../../shared/services/content.service';
import { ContentController } from './content.controller';
import { SiteController } from './site.controller';
import { DashboardController } from './dashboard.controller';
import { WidgetController } from './widget.controller';
import { WidgetRepository } from '../../shared/repository/widget.repository';
import { WidgetService } from '../../shared/services/widget.service';
import { DashboardService } from '../../shared/services/dashboard.service';
import { SiteService } from '../../shared/services/site.service';
import { SiteRepository } from '../../shared/repository/site.repository';
import { DashboardRepository } from '../../shared/repository/dashboard.repository';
import { DashboardConfigController } from './dashboard-config.controller';

@Module({
  providers: [
    SiteService, SiteRepository,
    ContentService, ContentRepository,
    DashboardService, DashboardRepository,
    WidgetService, WidgetRepository,
  ],
  controllers: [
    SiteController,
    ContentController,
    DashboardController,
    WidgetController,
    DashboardConfigController
  ]
})
export class CMSModule { }
