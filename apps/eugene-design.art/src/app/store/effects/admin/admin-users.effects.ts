import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AdminUsersService } from '../../services/admin/admin-users.service';
import * as adminUsersActions from '../../actions/admin/admin.users.actions';


@Injectable()
export class AdminUsersEffects {
  constructor(
    private actions$: Actions,
    private adminUsersService: AdminUsersService
  ) {}

  getAllUsers$ = createEffect(() => this.actions$.pipe(
    ofType(adminUsersActions.getAllUsers),
    switchMap(() => this.adminUsersService.getAllUsers().pipe(
      map(response => adminUsersActions.getAllUsersSuccess({ dto: response })),
      catchError(err => of(adminUsersActions.getAllUsersFailed(err)))
    ))
  ));

  createUser$ = createEffect(() => this.actions$.pipe(
    ofType(adminUsersActions.createUser),
    switchMap((data) => this.adminUsersService.createUser(data.user).pipe(
      map(response => adminUsersActions.createUserSuccess({ dto: response })),
      catchError(err => of(adminUsersActions.createUserFailed(err)))
    ))
  ));

  editUser$ = createEffect(() => this.actions$.pipe(
    ofType(adminUsersActions.editUser),
    switchMap((data) => this.adminUsersService.editUser(data.user).pipe(
      map(response => adminUsersActions.editUserSuccess({ dto: response })),
      catchError(err => of(adminUsersActions.editUserFailed(err)))
    ))
  ));

  deleteUser$ = createEffect(() => this.actions$.pipe(
    ofType(adminUsersActions.deleteUser),
    switchMap((data) => this.adminUsersService.deleteUser(data.userId).pipe(
      map(response => adminUsersActions.deleteUserSuccess()),
      catchError(err => of(adminUsersActions.deleteUserFailed(err)))
    ))
  ));
}
