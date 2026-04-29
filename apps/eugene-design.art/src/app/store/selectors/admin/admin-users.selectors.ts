import { createSelector } from "@ngrx/store";
import { IAdminUsersState } from "../../models";
import { selectAdminUsersState } from "../app-state.selectors";

export const selectIsUsersLoading   = createSelector(selectAdminUsersState, (adminUsersState) => adminUsersState.loadingUsers);

export const selectGetAllUsers  = createSelector(selectAdminUsersState, (adminUsersState: IAdminUsersState) => {
  return adminUsersState.users;
});
