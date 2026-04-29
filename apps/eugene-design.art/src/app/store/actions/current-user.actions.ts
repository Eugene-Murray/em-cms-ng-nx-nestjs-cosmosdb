import { createAction, props } from "@ngrx/store";

export const currentUser            = createAction('[CurrentUser] Current User', props<{ currentUser: any }>());
