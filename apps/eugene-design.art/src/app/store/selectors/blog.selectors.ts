import { createSelector } from "@ngrx/store";
import { IBlogState } from "../models";
import { selectBlogState } from "./app-state.selectors";

export const selectIsBlogArticlesLoading   = createSelector(selectBlogState, (blogState) => blogState.loadingBLogArticles);

export const selectBlogArticles  = createSelector(selectBlogState, (blogState: IBlogState) => {
  return blogState.blogArticles;
});

export const selectArticle = (contentId: string) =>
  createSelector(selectBlogState, (selectBlogState: IBlogState) => {
    return selectBlogState.blogArticles.find((x) => {
      return x.contentId === contentId;
    });
  });
