import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { Widget } from '../../shared/db-entities/widget.entity';
import { WidgetService } from '../../shared/services/widget.service';
import { v4 as uuidv4 } from 'uuid';
import { CreateUpdateWidgetDto } from '@em-cms/em-models';

@Controller('widget')
export class WidgetController {
    constructor(private readonly widgetService: WidgetService) { }

    @Post()
    async create(@Body() createWidget: CreateUpdateWidgetDto): Promise<Widget | undefined> {
      createWidget.widgetId = uuidv4();
        return this.widgetService.create(createWidget);
    }

    @Put()
    async update(@Body() updateContact: CreateUpdateWidgetDto): Promise<Widget | undefined> {
        return this.widgetService.update(updateContact);
    }

    @Get()
    async findAll(): Promise<Widget[]> {
        return this.widgetService.getAll();
    }

    @Get(':siteId')
    async findBySiteId(@Param('siteId') siteId: string): Promise<Widget | undefined> {
        return this.widgetService.getBySiteId(siteId);
    }

    @Get(':siteName')
    async findBySiteName(@Param('siteName') siteName: string): Promise<Widget | undefined> {
        return this.widgetService.getBySiteName(siteName);
    }
}
