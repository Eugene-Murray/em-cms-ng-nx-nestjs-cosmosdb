import { SiteType } from "@em-cms/em-models";

export class Site {
  id: string | undefined;
  siteId?: string;
  siteName: string | undefined;
  siteType: SiteType | undefined;
  siteSections?: string[];
  createdAt?: Date;
  updatedAt?: Date;

  constructor(site: Partial<Site>) {
    Object.assign(this, site);
  }
}
