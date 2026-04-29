import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminSiteService } from '../../shared/services/admin/admin-site.service';
import { IAdminCreateEditSiteDto, IAdminGetAllSitesDto, ISite } from '@em-cms/em-models';
import { Site } from '../../shared/db-entities/site.entity';
import { v4 as uuidv4 } from 'uuid';

@Controller('admin/ts-watch')
@UseGuards(JwtAuthGuard)
export class AdminTSWatchController {

  constructor(private readonly adminSiteService: AdminSiteService) { }

  @Post()
  async create(@Body() createSite: IAdminCreateEditSiteDto): Promise<Site | undefined> {
    createSite.site.siteId = uuidv4();
    return this.adminSiteService.create(new Site(createSite.site));
  }

  @Put()
  async update(@Body() updateSite: IAdminCreateEditSiteDto): Promise<Site | undefined> {
    return this.adminSiteService.update(new Site(updateSite.site));
  }

  @Delete(':siteId')
  async delete(@Param('siteId') siteId: string): Promise<boolean> {
    return await this.adminSiteService.delete(siteId);
  }

  @Get()
  async findAll(): Promise<IAdminGetAllSitesDto> {
    return { sites: (await this.adminSiteService.getAll()).map(site => this.mapUserToISite(site)) };
  }

  // TODO: site automapper
  mapUserToISite(site: Site): ISite {
    return {
      siteId: site.siteId,
      siteName: site.siteName,
      siteType: site.siteType,
      siteSections: site.siteSections,
      createdAt: site.createdAt,
      updatedAt: site.updatedAt
    };
  }
}


