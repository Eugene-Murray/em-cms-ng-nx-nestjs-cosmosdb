import { ISite } from "../../entities/site-interfaces";

export interface IAdminGetAllSitesDto  {
  sites: ISite[];
}

export interface IAdminCreateEditSiteDto {
  site: ISite;
}

