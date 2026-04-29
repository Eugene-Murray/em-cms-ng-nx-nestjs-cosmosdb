import { Action, createReducer, on } from '@ngrx/store';
import * as actions from '../../actions/admin/admin.users.actions';
import { IAdminUsersState } from '../../models';
import { cloneDeep } from 'lodash';


export const adminUsersInitialState: IAdminUsersState = {
  users: [],
  loadingUsers: false,
  savingUser: false
};

const reducer = createReducer(
  adminUsersInitialState,
  // getAllUsers
  on(actions.getAllUsers, (state, action): IAdminUsersState => {
    return {
      ...state,
      loadingUsers: true
    };
  }),
  on(actions.getAllUsersSuccess, (state, action): IAdminUsersState => {
    return {
      ...state,
      users: action.dto.users,
      loadingUsers: false
    };
  }),
  on(actions.getAllUsersFailed, (state, error): IAdminUsersState => {
    console.error(error);
    return {
      ...state,
      loadingUsers: false
    };
  }),

  // createUser
  on(actions.createUser, (state, action): IAdminUsersState => {
    return {
      ...state,
      savingUser: true
    };
  }),
  on(actions.createUserSuccess, (state, action): IAdminUsersState => {
    const newstate = cloneDeep(state) as IAdminUsersState;
    newstate.users.push(action.dto.user);
    return {
      ...state,
      users: newstate.users,
      savingUser: false
    };
  }),
  on(actions.createUserFailed, (state, error): IAdminUsersState => {
    console.error(error);
    return {
      ...state,
      savingUser: false
    };
  }),

  // editUser
  on(actions.editUser, (state, action): IAdminUsersState => {
    return {
      ...state,
      savingUser: true
    };
  }),
  on(actions.editUserSuccess, (state, action): IAdminUsersState => {
    const newstate = cloneDeep(state) as IAdminUsersState;
    let user = newstate.users.find(u => u.userId === action.dto.user.userId);
    user = action.dto.user;
    return {
      ...state,
      users: newstate.users,
      savingUser: false
    };
  }),
  on(actions.editUserFailed, (state, error): IAdminUsersState => {
    console.error(error);
    return {
      ...state,
      savingUser: false
    };
  }),
);

export function adminUsersReducers(state: IAdminUsersState | undefined, action: Action): IAdminUsersState {
  return reducer(state, action);
}
