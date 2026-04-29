import { Action, createReducer, on } from '@ngrx/store';
import * as actions from '../actions/current-user.actions';
import { ICurrentUserState } from '../models';


export const currentUserInitialState: ICurrentUserState = {
  currentUser: null
};

const reducer = createReducer(
  currentUserInitialState,
  on(actions.currentUser, (state, action): ICurrentUserState => {
    return {
      ...state,
      currentUser: action.currentUser
    };
  }),
);

export function currentUserReducers(state: ICurrentUserState | undefined, action: Action): ICurrentUserState {
  return reducer(state, action);
}
