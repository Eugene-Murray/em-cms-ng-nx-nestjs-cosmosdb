import { createSelector } from "@ngrx/store";
import { INewsState } from "../models";
import { selectNewsState } from "./app-state.selectors";

export const selectIsBingNewsLoading   = createSelector(selectNewsState, (newsState) => newsState.loadingBingNews);

export const selectBingNews  = createSelector(selectNewsState, (newsState: INewsState) => {
  return newsState.bingNews;
});
