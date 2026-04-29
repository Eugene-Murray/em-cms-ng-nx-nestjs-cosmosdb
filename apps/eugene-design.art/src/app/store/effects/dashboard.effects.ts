import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { IAppState } from '../models';
import { DashboardService } from '../services/dashboard.service';
import * as dashboardActions from '../actions/dashboard.actions';
import {
  selectSelectedDashboard,
  selectSelectedDashboardId,
} from '../../store/selectors';
import { catchError, map, mergeMap, withLatestFrom } from 'rxjs/operators';
import { of } from 'rxjs';
import * as lodash from 'lodash';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class DashboardEffects {
  constructor(
    private actions$: Actions,
    private dashboardService: DashboardService,
    private store: Store<IAppState>
  ) {}

  // Config
  getDashboardConfigBySiteIdAndSiteSection$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.getDashboardConfigBySiteNameAndSiteSection),
      mergeMap((data) =>
        this.dashboardService
          .getDashboardConfiguaration(data.websiteName, data.siteSection)
          .pipe(
            map((response) =>
              dashboardActions.getDashboardConfigBySiteNameAndSiteSectionSuccess(
                { dashBoardConfigs: response }
              )
            ),
            catchError((err) =>
              of(
                dashboardActions.getDashboardConfigBySiteNameAndSiteSectionFailed(
                  err
                )
              )
            )
          )
      )
    )
  );

  // Dashboards
  getAllDashboards$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.getAllDashboards),
      mergeMap((data) =>
        this.dashboardService.getAllDashboards().pipe(
          map((response) =>
            dashboardActions.getAllDashboardsSuccess({ dashboards: response })
          ),
          catchError((err) => of(dashboardActions.getAllDashboardsFailed(err)))
        )
      )
    )
  );

  getAllDashboardsBySiteName$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.getAllDashboardsBySiteName),
      mergeMap((action) =>
        this.dashboardService.getAllDashboardsBySiteName(action.siteName).pipe(
          map((response) =>
            dashboardActions.getAllDashboardsBySiteNameSuccess({
              dashboards: response,
            })
          ),
          catchError((err) =>
            of(dashboardActions.getAllDashboardsBySiteNameFailed(err))
          )
        )
      )
    )
  );

  createDashboard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.createDashboard),
      mergeMap((data) =>
        this.dashboardService.createDashboard().pipe(
          map((response) =>
            dashboardActions.createDashboardSuccess({ newDashboard: response })
          ),
          catchError((err) => of(dashboardActions.createDashboardFailed(err)))
        )
      )
    )
  );

  saveSelectedDashboardWithWidgets$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.saveSelectedDashboardWithWidgets),
      withLatestFrom(this.store.select(selectSelectedDashboard)),
      mergeMap(([data, selectedDashboard]) => {
        const editDashboard = lodash.cloneDeep(selectedDashboard);
        if (editDashboard) {
          editDashboard.widgets = data.dashboardWidgets;
        }

        return this.dashboardService
          .saveSelectedDashboardWithWidgets(editDashboard)
          .pipe(
            map((response) =>
              dashboardActions.saveSelectedDashboardWithWidgetsSuccess({
                editDashboard: response,
              })
            ),
            catchError((err) =>
              of(dashboardActions.saveSelectedDashboardWithWidgetsFailed(err))
            )
          );
      })
    )
  );

  deleteDashboard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.deleteDashboard),
      mergeMap((data) =>
        this.dashboardService.deleteDashboard().pipe(
          map((response) =>
            dashboardActions.deleteDashboardSuccess({ dashboardId: '' })
          ),
          catchError((err) => of(dashboardActions.deleteDashboardFailed(err)))
        )
      )
    )
  );

  // Widgets
  getAllWidgets$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.getAllWidgets),
      mergeMap((data) =>
        this.dashboardService.getAllWidgets().pipe(
          map((response) =>
            dashboardActions.getAllWidgetsSuccess({ widgets: response })
          ),
          catchError((err) => of(dashboardActions.getAllWidgetsFailed(err)))
        )
      )
    )
  );

  getAllWidgetsBySiteName$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.getAllWidgetsBySiteName),
      mergeMap((action) =>
        this.dashboardService.getAllWidgetsBySiteName(action.siteName).pipe(
          map((response) => {
            return dashboardActions.getAllWidgetsBySiteNameSuccess({
              widgets: response,
            });
          }),
          catchError((err) =>
            of(dashboardActions.getAllWidgetsBySiteNameFailed(err))
          )
        )
      )
    )
  );

  createWidget$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.createWidget),
      mergeMap((data) =>
        this.dashboardService.createWidget().pipe(
          map((response) =>
            dashboardActions.createWidgetSuccess({ widget: response })
          ),
          catchError((err) => of(dashboardActions.createWidgetFailed(err)))
        )
      )
    )
  );

  editWidget$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.editWidget),
      mergeMap((data) =>
        this.dashboardService.editWidget().pipe(
          map((response) =>
            dashboardActions.editWidgetSuccess({ widget: response })
          ),
          catchError((err) => of(dashboardActions.editWidgetFailed(err)))
        )
      )
    )
  );

  deleteWidget$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.deleteWidget),
      mergeMap((data) =>
        this.dashboardService.deleteWidget().pipe(
          map((response) =>
            dashboardActions.deleteWidgetSuccess({ widgetId: data.widgetId })
          ),
          catchError((err) => of(dashboardActions.deleteWidgetFailed(err)))
        )
      )
    )
  );

  addWidgetToDashboard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.addWidgetToDashboard),
      withLatestFrom(this.store.select(selectSelectedDashboardId)),
      mergeMap(([data, selectedDashboardId]) =>
        of({}).pipe(
          map(() =>
            dashboardActions.addWidgetToDashboardSuccess({
              widgetId: data.widgetId,
              uniqueWidgetDashboardId: `${data.widgetId}-${uuidv4()}`,
              dashboardId: selectedDashboardId,
            })
          )
        )
      )
    )
  );

  removeWidgetFromDashboard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.removeWidgetFromDashboard),
      withLatestFrom(this.store.select(selectSelectedDashboardId)),
      mergeMap(([data, selectedDashboardId]) =>
        of({}).pipe(
          map(() =>
            dashboardActions.removeWidgetFromDashboardSuccess({
              uniqueWidgetDashboardId: data.uniqueWidgetDashboardId,
              dashboardId: selectedDashboardId,
            })
          )
        )
      )
    )
  );

  resizeWidget$ = createEffect(() =>
    this.actions$.pipe(
      ofType(dashboardActions.resizeWidget),
      withLatestFrom(this.store.select(selectSelectedDashboardId)),
      mergeMap(([data, selectedDashboardId]) =>
        of({}).pipe(
          map(() =>
            dashboardActions.resizeWidgetSuccess({
              widgetId: data.widgetId,
              cols: data.cols,
              rows: data.rows,
              x: data.x,
              y: data.y,
              dashboardId: selectedDashboardId,
            })
          )
        )
      )
    )
  );
}


