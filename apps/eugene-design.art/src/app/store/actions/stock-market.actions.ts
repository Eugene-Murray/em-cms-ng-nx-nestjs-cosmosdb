import { createAction, props } from "@ngrx/store";

export const getTradeAlerts         = createAction('[Stock Market] Get Trade Alerts');
export const getTradeAlertsSuccess  = createAction('[Stock Market] Get Trade Alerts Success', props<{ alerts: any[] }>());
export const getTradeAlertsFailed   = createAction('[Stock Market] Get Trade Alerts Failed', props<any>());

export const getStockMarketBingNews            = createAction('[Stock Market] Get Bing News', props<{ searchCriteria: string }>());
export const getStockMarketBingNewsSuccess     = createAction('[Stock Market] Get Bing News Success', props<{ news: any }>());
export const getStockMarketBingNewsFailed      = createAction('[Stock Market] Get Bing News Failed', props<any>());
