import { SiteType } from '../enums/enums';

export class CreateUpdateSiteDto {
    siteId?: string;
    siteName: string | undefined;
    siteType: SiteType | undefined;
    siteSections?: string[];
}
