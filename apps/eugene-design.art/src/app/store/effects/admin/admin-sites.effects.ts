import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as adminSitesActions from '../../actions/admin/admin.sites.actions';
import { AdminSitesService } from '../../services/admin/admin-sites.service';


@Injectable()
export class AdminSitesEffects {
  constructor(
    private actions$: Actions,
    private adminSitesService: AdminSitesService
  ) {}

  getAllSites$ = createEffect(() => this.actions$.pipe(
    ofType(adminSitesActions.getAllSites),
    switchMap(() => this.adminSitesService.getAllSites().pipe(
      map(response => adminSitesActions.getAllSitesSuccess({ sites: response.sites })),
      catchError(err => of(adminSitesActions.getAllSitesFailed(err)))
    ))
  ));

  createSite$ = createEffect(() => this.actions$.pipe(
    ofType(adminSitesActions.createSite),
    switchMap((data) => this.adminSitesService.createSite(data.site).pipe(
      map(response => adminSitesActions.createSiteSuccess({ dto: response })),
      catchError(err => of(adminSitesActions.createSiteFailed(err)))
    ))
  ));

  editSite$ = createEffect(() => this.actions$.pipe(
    ofType(adminSitesActions.editSite),
    switchMap((data) => this.adminSitesService.editSite(data.site).pipe(
      map(response => adminSitesActions.editSiteSuccess({ dto: response })),
      catchError(err => of(adminSitesActions.editSiteFailed(err)))
    ))
  ));

  deleteSite$ = createEffect(() => this.actions$.pipe(
    ofType(adminSitesActions.deleteSite),
    switchMap((data) => this.adminSitesService.deleteSite(data.siteId).pipe(
      map(response => adminSitesActions.deleteSiteSuccess()),
      catchError(err => of(adminSitesActions.deleteSiteFailed(err)))
    ))
  ));
}
