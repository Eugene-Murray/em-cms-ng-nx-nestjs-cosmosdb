import { createSelector } from "@ngrx/store";
import { ICurrentUserState } from "../models";
import { selectCurrentUserState } from "./app-state.selectors";


export const selectCurrentUser  = createSelector(selectCurrentUserState, (currentUserState: ICurrentUserState) => {
  return currentUserState.currentUser;
});
