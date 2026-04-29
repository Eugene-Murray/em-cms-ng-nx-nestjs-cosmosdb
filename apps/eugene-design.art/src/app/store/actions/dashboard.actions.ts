import { IDashboardOptions, IWidget, IDashboard } from '@em-cms/em-models';//'@em-cms/em-cms-shared/api-interfaces';
import { createAction, props } from '@ngrx/store';
import { GridsterItem } from 'angular-gridster2';
//import { IDashboard } from '../../modules/dashboard/models';

// Configs
export const getDashboardConfigBySiteNameAndSiteSection         = createAction('[Dashboard] Get Dashboard Config BySiteNameAndSite Section', props<{ websiteName: string, siteSection: string }>());
export const getDashboardConfigBySiteNameAndSiteSectionSuccess  = createAction('[Dashboard] Get Dashboard Config BySiteNameAndSite Section Success', props<{ dashBoardConfigs: IDashboardOptions[] }>());
export const getDashboardConfigBySiteNameAndSiteSectionFailed   = createAction('[Dashboard] Get Dashboard Config BySiteNameAndSite Section Failed', props<any>());

// Dashboards
export const getAllDashboards         = createAction('[Dashboard] Get All Dashboards');
export const getAllDashboardsSuccess  = createAction('[Dashboard] Get All Dashboards Success', props<{ dashboards: any[] }>());
export const getAllDashboardsFailed     = createAction('[Dashboard] Get All Dashboards Failed', props<any>());

export const getAllDashboardsBySiteName         = createAction('[Dashboard] Get All Dashboards By Site Name', props<{ siteName: string }>());
export const getAllDashboardsBySiteNameSuccess  = createAction('[Dashboard] Get All Dashboards By Site Name Success', props<{ dashboards: any[] }>());
export const getAllDashboardsBySiteNameFailed     = createAction('[Dashboard] Get All Dashboards By Site Name Fail', props<any>());

export const createDashboard                    = createAction('[Dashboard] Create Dashboard');
export const createDashboardSuccess            = createAction('[Dashboard] Create Dashboard Success', props<{ newDashboard: IDashboard }>());
export const createDashboardFailed               = createAction('[Dashboard] Create Dashboard Failed', props<any>());

export const saveSelectedDashboardWithWidgets                    = createAction('[Dashboard] Save Selected Dashboard With Widgets', props<{ dashboardWidgets: IWidget[] }>());
export const saveSelectedDashboardWithWidgetsSuccess            = createAction('[Dashboard] Save Dashboard And Widgets Success', props<{ editDashboard: IDashboard }>());
export const saveSelectedDashboardWithWidgetsFailed               = createAction('[Dashboard] Save Dashboard And Widgets Failed', props<any>());

export const deleteDashboard          = createAction('[Dashboard] Delete Dashboard');
export const deleteDashboardSuccess   = createAction('[Dashboard] Delete Dashboard Success', props<{ dashboardId: string }>());
export const deleteDashboardFailed      = createAction('[Dashboard] Delete Dashboard Failed', props<any>());

export const switchSelectedDashboard = createAction('[Dashboard] Switch Selected Dashboard', props<{ dashboardId: string }>());

// Widgets
export const getAllWidgets            = createAction('[Dashboard] Get All Widgets');
export const getAllWidgetsSuccess     = createAction('[Dashboard] Get All Widgets Success', props<{ widgets: IWidget[] }>());
export const getAllWidgetsFailed        = createAction('[Dashboard] Get All Widgets Failed', props<any>());

export const getAllWidgetsBySiteName            = createAction('[Dashboard] Get All Widgets By SiteName', props<{ siteName: string }>());
export const getAllWidgetsBySiteNameSuccess     = createAction('[Dashboard] Get All Widgets By SiteName Success', props<{ widgets: IWidget[] }>());
export const getAllWidgetsBySiteNameFailed        = createAction('[Dashboard] Get All Widgets By SiteName Fail', props<any>());

export const createWidget          = createAction('[Dashboard] Create Widget', props<{ widget: IWidget }>());
export const createWidgetSuccess   = createAction('[Dashboard] Create Widget Success', props<{ widget: IWidget }>());
export const createWidgetFailed      = createAction('[Dashboard] Create Widget Failed', props<any>());

export const editWidget          = createAction('[Dashboard] Edit Widget', props<{ widget: IWidget }>());
export const editWidgetSuccess   = createAction('[Dashboard] Edit Widget Success', props<{ widget: IWidget }>());
export const editWidgetFailed      = createAction('[Dashboard] Edit Widget Failed', props<any>());

export const deleteWidget          = createAction('[Dashboard] Delete Widget', props<{ widgetId: string }>());
export const deleteWidgetSuccess   = createAction('[Dashboard] Delete Widget Success', props<{ widgetId: string }>());
export const deleteWidgetFailed      = createAction('[Dashboard] Delete Widget Failed', props<any>());

export const addWidgetToDashboard          = createAction('[Dashboard] Add Widget To Dashboard', props<{ widgetId: string }>());
export const addWidgetToDashboardSuccess   = createAction('[Dashboard] Add Widget To Dashboard Success', props<{ widgetId: string, uniqueWidgetDashboardId: string, dashboardId: string | undefined }>());

export const removeWidgetFromDashboard          = createAction('[Dashboard] Remove Widget From Dashboard', props<{ uniqueWidgetDashboardId: string }>());
export const removeWidgetFromDashboardSuccess   = createAction('[Dashboard] Remove Widget From Dashboard Success', props<{ uniqueWidgetDashboardId: string, dashboardId: string | undefined }>());


export const resizeWidget         = createAction('[Dashboard] Resize Widget', props<{ widgetId: string, cols: number, rows: number, x: number, y: number }>());
export const resizeWidgetSuccess  = createAction('[Dashboard] Resize Widget Success', props<{ widgetId: string, cols: number, rows: number, x: number, y: number, dashboardId: string | undefined }>());
