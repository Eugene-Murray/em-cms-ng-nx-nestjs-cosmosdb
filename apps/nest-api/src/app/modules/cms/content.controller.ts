import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Content } from '../../shared/db-entities/content.entity';
import { ContentService } from '../../shared/services/content.service';
import { CreateUpdateContentDto } from '@em-cms/em-models';

@Controller('content')
export class ContentController {

  constructor(private readonly contentService: ContentService) { }

  @Post()
  async create(@Body() createContact: CreateUpdateContentDto): Promise<Content | undefined> {
    createContact.contentId = uuidv4();
    return this.contentService.create(new Content(createContact));
  }

  @Put()
  async update(@Body() updateContact: CreateUpdateContentDto): Promise<Content | undefined> {
    return this.contentService.update(new Content(updateContact));
  }

  @Get()
  async findAll(): Promise<Content[]> {
    return this.contentService.getAll();
  }

  @Get(':siteId')
  async findAllBySiteId(@Param('siteId') siteId: string): Promise<Content[]> {
    return this.contentService.getAllBySiteId(siteId);
  }

  @Get(['/:siteName/:siteSection'])
  async findAllBySiteNameAndSection(@Param('siteName') siteName: string, @Param('siteSection') siteSection: string): Promise<Content[]> {
    return this.contentService.getAllBySiteNameAndSection(siteName, siteSection);
  }

  @Get('/content-by-id/:contentId')
  findOneByContentId(@Param('contentId') contentId: string) : Promise<Content | undefined> {
    return this.contentService.findOneByContentId(contentId);
  }

}
