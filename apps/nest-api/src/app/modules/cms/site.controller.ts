import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { SiteService } from '../../shared/services/site.service';
import { v4 as uuidv4 } from 'uuid';
import { Site } from '../../shared/db-entities/site.entity';
import { CreateUpdateSiteDto } from '@em-cms/em-models';

@Controller('site')
export class SiteController {

    constructor(private readonly siteService: SiteService) { }

    @Post()
    async create(@Body() createSite: CreateUpdateSiteDto): Promise<Site | undefined> {
        createSite.siteId = uuidv4();
        return this.siteService.create(new Site(createSite));
    }

    @Put()
    async update(@Body() updateContact: CreateUpdateSiteDto): Promise<Site | undefined> {
        return this.siteService.update(new Site(updateContact));
    }

    @Get()
    async findAll(): Promise<Site[]> {
        return this.siteService.getAll();
    }

    @Get(':siteId')
    async findBySiteId(@Param('siteId') siteId: string): Promise<Site | undefined> {
        return this.siteService.getBySiteId(siteId);
    }
}
