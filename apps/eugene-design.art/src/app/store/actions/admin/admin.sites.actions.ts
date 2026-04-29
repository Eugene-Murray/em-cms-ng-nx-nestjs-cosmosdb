import { ISite, IAdminCreateEditSiteDto } from "@em-cms/em-models";
import { createAction, props } from "@ngrx/store";

export const getAllSites         = createAction('[Admin Manage Sites] Get All Sites');
export const getAllSitesSuccess  = createAction('[Admin Manage Sites] Get All Sites Success', props<{ sites: ISite[] }>());
export const getAllSitesFailed     = createAction('[Admin Manage Sites] Get All Sites Fail', props<any>());

export const createSite           = createAction('[Admin Manage Sites] Create User', props<{ site: ISite }>());
export const createSiteSuccess    = createAction('[Admin Manage Sites] Create User Success', props<{ dto: IAdminCreateEditSiteDto }>());
export const createSiteFailed     = createAction('[Admin Manage Sites] Create User Fail', props<any>());

export const editSite           = createAction('[Admin Manage Sites] Edit User', props<{ site: ISite }>());
export const editSiteSuccess    = createAction('[Admin Manage Sites] Edit User Success', props<{ dto: IAdminCreateEditSiteDto }>());
export const editSiteFailed     = createAction('[Admin Manage Sites] Edit User Fail', props<any>());

export const deleteSite           = createAction('[Admin Manage Sites] Delete User', props<{ siteId: string }>());
export const deleteSiteSuccess    = createAction('[Admin Manage Sites] Delete User Success');
export const deleteSiteFailed     = createAction('[Admin Manage Sites] Delete User Fail', props<any>());

