import { createSelector } from '@ngrx/store';
import { IDashboardState } from '../models';
import { selectDashboardState } from './app-state.selectors';

export const selectIsDashboardConfigLoading = createSelector(
  selectDashboardState,
  (dashboardState) => dashboardState.loadingDashboardConfig
);

export const selectDashboardConfigBySiteSection = (siteSection: string) =>
  createSelector(selectDashboardState, (dashboardState: IDashboardState) => {
    return dashboardState.dashBoardConfigs.find(
      (x) => x.siteSection === siteSection
    );
  });

export const selectWidgetsLoading = createSelector(
  selectDashboardState,
  (dashboardState) => dashboardState?.loadingGetAllWidgets
);

export const selectWidgetsBySiteSection = (siteSection: string) =>
  createSelector(selectDashboardState, (dashboardState: IDashboardState) => {
    return dashboardState?.widgets?.filter(
      (x) => x.siteSection === siteSection
    );
  });

export const selectDashboardsLoading = createSelector(
  selectDashboardState,
  (dashboardState) => dashboardState.loadingDashboards
);

export const selectDashboardsBySiteSection = (siteSection: string) =>
  createSelector(selectDashboardState, (dashboardState: IDashboardState) => {
    return dashboardState?.dashboards?.filter(
      (x) => x.siteSection === siteSection
    );
  });

export const selectSelectedDashboardId = createSelector(
  selectDashboardState,
  (dashboardState: IDashboardState) => {
    return dashboardState?.selectedDashboard?.dashboardId;
  }
);

export const selectSelectedDashboard = createSelector(
  selectDashboardState,
  (dashboardState: IDashboardState) => {
    return dashboardState?.selectedDashboard;
  }
);

export const selectEditingDashBoard = createSelector(
  selectDashboardState,
  (dashboardState: IDashboardState) => {
    return dashboardState?.editingDashboard;
  }
);
