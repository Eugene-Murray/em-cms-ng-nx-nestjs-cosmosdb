import { Injectable, NotFoundException } from '@nestjs/common';
import { Site } from '../db-entities/site.entity';
import { SiteRepository } from '../repository/site.repository';
import { CreateUpdateSiteDto } from '@em-cms/em-models';

@Injectable()
export class SiteService {
    constructor(private readonly siteRepository: SiteRepository) { }

    async create(site: CreateUpdateSiteDto): Promise<Site | undefined> {
        return this.siteRepository.create(new Site(site));
    }

    async update(site: CreateUpdateSiteDto): Promise<Site | undefined> {
        return this.siteRepository.upsert(new Site(site));
    }

    async delete(contentId: string, siteId: string) {
        const site = await this.siteRepository.getBySiteId(siteId);
        if (site) {
            return this.siteRepository.remove(contentId, siteId);
        }

        throw new NotFoundException('Item with id: ' + contentId + ' not found');
    }

    async getAll(): Promise<Site[]> {
        return this.siteRepository.findAll();
    }

    async getBySiteId(siteId: string): Promise<Site | undefined> {
        return this.siteRepository.getBySiteId(siteId);
    }
}
