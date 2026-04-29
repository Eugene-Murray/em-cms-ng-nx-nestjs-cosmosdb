import { SiteType } from "../enums/enums";

export interface ISite {
  siteId?: string;
  siteName: string | undefined;
  siteType: SiteType | undefined;
  siteSections?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}
