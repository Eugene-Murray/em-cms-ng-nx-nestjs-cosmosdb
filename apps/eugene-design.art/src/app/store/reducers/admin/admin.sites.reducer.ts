import { Action, createReducer, on } from '@ngrx/store';
import * as actions from '../../actions/admin/admin.sites.actions';
import { IAdminSitesState } from '../../models';
import { cloneDeep } from 'lodash';


export const adminSitesInitialState: IAdminSitesState = {
  sites: [],
  loadingSites: false,
  savingSite: false
};

const reducer = createReducer(
  adminSitesInitialState,
  on(actions.getAllSites, (state, action): IAdminSitesState => {
    return {
      ...state,
      loadingSites: true
    };
  }),
  on(actions.getAllSitesSuccess, (state, action): IAdminSitesState => {
    return {
      ...state,
      sites: action.sites,
      loadingSites: false
    };
  }),
  on(actions.getAllSitesFailed, (state, error): IAdminSitesState => {
    console.error(error);
    return {
      ...state,
      loadingSites: false
    };
  }),

  // createsite
  on(actions.createSite, (state, action): IAdminSitesState => {
    return {
      ...state,
      savingSite: true
    };
  }),
  on(actions.createSiteSuccess, (state, action): IAdminSitesState => {
    const newstate = cloneDeep(state) as IAdminSitesState;
    newstate.sites.push(action.dto.site);
    return {
      ...state,
      sites: newstate.sites,
      savingSite: false
    };
  }),
  on(actions.createSiteFailed, (state, error): IAdminSitesState => {
    console.error(error);
    return {
      ...state,
      savingSite: false
    };
  }),

  // editsite
  on(actions.editSite, (state, action): IAdminSitesState => {
    return {
      ...state,
      savingSite: true
    };
  }),
  on(actions.editSiteSuccess, (state, action): IAdminSitesState => {
    const newstate = cloneDeep(state) as IAdminSitesState;
    let site = newstate.sites.find(u => u.siteId === action.dto.site.siteId);
    site = action.dto.site;
    return {
      ...state,
      sites: newstate.sites,
      savingSite: false
    };
  }),
  on(actions.editSiteFailed, (state, error): IAdminSitesState => {
    console.error(error);
    return {
      ...state,
      savingSite: false
    };
  }),
);

export function adminSitesReducers(state: IAdminSitesState | undefined, action: Action): IAdminSitesState {
  return reducer(state, action);
}
