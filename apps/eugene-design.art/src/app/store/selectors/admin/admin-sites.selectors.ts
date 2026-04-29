import { createSelector } from "@ngrx/store";
import { IAdminSitesState } from "../../models";
import { selectAdminSitesState } from "../app-state.selectors";

export const selectIsSitesLoading   = createSelector(selectAdminSitesState, (adminSitesState) => adminSitesState.loadingSites);

export const selectGetAllSites  = createSelector(selectAdminSitesState, (adminSitesState: IAdminSitesState) => {
  return adminSitesState.sites;
});
