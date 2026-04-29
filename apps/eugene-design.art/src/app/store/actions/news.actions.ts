import { createAction, props } from "@ngrx/store";

export const getBingNews            = createAction('[News] Get Bing News', props<{ searchCriteria: string }>());
export const getBingNewsSuccess     = createAction('[News] Get Bing News Success', props<{ news: any }>());
export const getBingNewsFailed      = createAction('[News] Get Bing News Failed', props<any>());
