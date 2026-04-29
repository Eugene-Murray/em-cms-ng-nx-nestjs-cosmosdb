import { Action, createReducer, on } from '@ngrx/store';
import { cloneDeep } from 'lodash';
import * as actions from '../actions/news.actions';
import { INewsState } from '../models';


export const newsInitialState: INewsState = {
  bingNews: [],
  loadingBingNews: false
};

const reducer = createReducer(
  newsInitialState,
  on(actions.getBingNews, (state, action): INewsState => {
    return {
      ...state,
      loadingBingNews: true
    };
  }),
  on(actions.getBingNewsSuccess, (state, action): INewsState => {
    const bingNews = cloneDeep(state.bingNews);
    bingNews.push(...action.news.webPages.value);
    return {
      ...state,
      bingNews,
      loadingBingNews: false
    };
  }),
  on(actions.getBingNewsFailed, (state, error): INewsState => {
    console.log(error);
    return {
      ...state,
      loadingBingNews: false
    };
  }),
);

export function newsReducers(state: INewsState | undefined, action: Action): INewsState {
  return reducer(state, action);
}
