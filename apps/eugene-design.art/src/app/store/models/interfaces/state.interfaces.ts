import { IContent, IDashboard, IDashboardOptions, ISite, IUser, IWidget } from '@em-cms/em-models';

export interface IAppState {
  dashboardState: IDashboardState;
  stockMarketState: IStockMarketState;
  newsState: INewsState;
  currentUserState: ICurrentUserState;
  blogState: IBlogState;

  // Admin
  adminUsersState: IAdminUsersState;
  adminSitesState: IAdminSitesState;
}

export interface IDashboardState {
  dashBoardConfigs: IDashboardOptions[],
  selectedDashboard?: IDashboard,
  dashboards: IDashboard[],
  widgets: IWidget[],

  loadingDashboards: boolean,
  loadingDashboardConfig: boolean,
  creatingDashboard: boolean,
  editingDashboard: boolean,
  deletingDashboard: boolean,
  loadingGetAllWidgets: boolean,
  creatingWidget: boolean,
  editingWidget: boolean,
  deletingWidget: boolean
}

export interface IStockMarketState {
  tradeAlerts: any[],
  bingNews: any[],
  loadingTradeAlerts: boolean,
  loadingBingNews: boolean
}

export interface INewsState {
  bingNews: unknown[],
  loadingBingNews: boolean
}

export interface IBlogState {
  blogArticles: IContent[],
  loadingBLogArticles: boolean
}

export interface IAdminUsersState {
  users: IUser[],
  loadingUsers: boolean,
  savingUser: boolean
}

export interface IAdminSitesState {
  sites: ISite[],
  loadingSites: boolean,
  savingSite: boolean
}

export interface ICurrentUserState {
  currentUser: any,
}
