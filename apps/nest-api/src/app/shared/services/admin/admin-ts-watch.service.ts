import { Injectable, NotFoundException } from '@nestjs/common';
import { Site } from '../../db-entities/site.entity';
import { AdminSiteRepository } from '../../repository/admin/admin-site.repository';
import { ISite } from '@em-cms/em-models';

@Injectable()
export class AdminTSWatchService {
    constructor(private readonly siteRepository: AdminSiteRepository) { }

    async create(site: ISite): Promise<Site | undefined> {
        return this.siteRepository.create(new Site(site));
    }

    async update(site: Site): Promise<Site | undefined> {
      if (site.siteId) {
        const existingSite = await this.siteRepository.getBySiteId(site.siteId);
        if (existingSite) {
          existingSite.updatedAt = site.updatedAt;
          existingSite.siteName = site.siteName;
          existingSite.siteType = site.siteType;
          existingSite.siteSections = site.siteSections;

          return this.siteRepository.upsert(existingSite);
        }
      }
      return undefined
    }

    async delete(siteId: string): Promise<boolean>{
        const site = await this.siteRepository.getBySiteId(siteId);
        if (site && site.id) {
            return this.siteRepository.remove(site.id, site.siteId);
        }

        throw new NotFoundException('Item with id: ' + siteId + ' not found');
    }

    async getAll(): Promise<Site[]> {
        return this.siteRepository.findAll();
    }
}
