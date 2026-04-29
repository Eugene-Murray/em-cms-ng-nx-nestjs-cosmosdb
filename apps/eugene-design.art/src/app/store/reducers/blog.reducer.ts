import { Action, createReducer, on } from '@ngrx/store';
import { cloneDeep } from 'lodash';
import * as actions from '../actions/blog.actions';
import { IBlogState } from '../models';


export const blogArticlesInitialState: IBlogState = {
  blogArticles: [],
  loadingBLogArticles: false
};

const reducer = createReducer(
  blogArticlesInitialState,
  on(actions.getAllBlogArticles, (state): IBlogState => {
    return {
      ...state,
      loadingBLogArticles: true
    };
  }),
  on(actions.getAllBlogArticlesSuccess, (state, action): IBlogState => {
    const blogArticles = cloneDeep(state.blogArticles);
    blogArticles.push(...action.blogArticles);
    return {
      ...state,
      blogArticles,
      loadingBLogArticles: false
    };
  }),
  on(actions.getAllBlogArticlesFailed, (state, error): IBlogState => {
    console.log(error);
    return {
      ...state,
      loadingBLogArticles: false
    };
  }),
  on(actions.createBlogArticle, (state): IBlogState => {
    return {
      ...state,
      //loadingBLogArticles: true
    };
  }),
  on(actions.createBlogArticleSuccess, (state, action): IBlogState => {
    const blogArticles = cloneDeep(state.blogArticles);
    //blogArticles.push(...action.blogArticle);
    return {
      ...state,
      blogArticles,
      //loadingBLogArticles: false
    };
  }),
  on(actions.createBlogArticleFailed, (state, error): IBlogState => {
    console.log(error);
    return {
      ...state,
      //loadingBLogArticles: false
    };
  }),
  on(actions.editBlogArticle, (state): IBlogState => {
    return {
      ...state,
      //loadingBLogArticles: true
    };
  }),
  on(actions.editBlogArticleSuccess, (state, action): IBlogState => {
    const blogArticles = cloneDeep(state.blogArticles);
    //blogArticles.push(...action.blogArticle);
    return {
      ...state,
      blogArticles,
      //loadingBLogArticles: false
    };
  }),
  on(actions.editBlogArticleFailed, (state, error): IBlogState => {
    console.log(error);
    return {
      ...state,
      //loadingBLogArticles: false
    };
  }),
);

export function blogReducers(state: IBlogState | undefined, action: Action): IBlogState {
  return reducer(state, action);
}
