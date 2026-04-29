import { createSelector } from '@ngrx/store';
import { IAppState } from '../models';

export const selectAppState           = (appState: IAppState) => appState;
export const selectStockMarketState   = (appState: IAppState) => appState.stockMarketState;
export const selectNewsState          = (appState: IAppState) => appState.newsState;
export const selectCurrentUserState   = (appState: IAppState) => appState.currentUserState;
export const selectDashboardState     = createSelector(selectAppState, (appState) => appState.dashboardState);

export const selectAdminUsersState    = (appState: IAppState) => appState.adminUsersState;
export const selectAdminSitesState    = (appState: IAppState) => appState.adminSitesState;

export const selectBlogState          = (appState: IAppState) => appState.blogState;
