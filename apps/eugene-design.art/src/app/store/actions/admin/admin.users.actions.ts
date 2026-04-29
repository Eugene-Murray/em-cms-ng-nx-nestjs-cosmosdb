import { IAdminCreateUserDto, IAdminEditUserDto, IAdminGetAllUsersDto, IUser } from "@em-cms/em-models";
import { createAction, props } from "@ngrx/store";

export const getAllUsers         = createAction('[Admin Manage Users] Get All Users');
export const getAllUsersSuccess  = createAction('[Admin Manage Users] Get All Users Success', props<{ dto: IAdminGetAllUsersDto }>());
export const getAllUsersFailed   = createAction('[Admin Manage Users] Get All Users Fail', props<any>());

export const getUserByEmail         = createAction('[Admin Manage Users] Get User By Email');
export const getUserByEmailSuccess  = createAction('[Admin Manage Users] Get User By Email Success', props<{ user: IUser }>());
export const getUserByEmailFailed   = createAction('[Admin Manage Users] Get User By Email Fail', props<any>());

export const getUserById          = createAction('[Admin Manage Users] Get User By Id');
export const getUserByIdSuccess   = createAction('[Admin Manage Users] Get User By Id Success', props<{ user: IUser }>());
export const getUserByIdFailed    = createAction('[Admin Manage Users] Get User By Id Fail', props<any>());

export const createUser           = createAction('[Admin Manage Users] Create User', props<{ user: IUser }>());
export const createUserSuccess    = createAction('[Admin Manage Users] Create User Success', props<{ dto: IAdminCreateUserDto }>());
export const createUserFailed     = createAction('[Admin Manage Users] Create User Fail', props<any>());

export const editUser           = createAction('[Admin Manage Users] Edit User', props<{ user: IUser }>());
export const editUserSuccess    = createAction('[Admin Manage Users] Edit User Success', props<{ dto: IAdminEditUserDto }>());
export const editUserFailed     = createAction('[Admin Manage Users] Edit User Fail', props<any>());

export const deleteUser           = createAction('[Admin Manage Users] Delete User', props<{ userId: string }>());
export const deleteUserSuccess    = createAction('[Admin Manage Users] Delete User Success');
export const deleteUserFailed     = createAction('[Admin Manage Users] Delete User Fail', props<any>());
