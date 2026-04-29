import { IContent } from "@em-cms/em-models";
import { createAction, props } from "@ngrx/store";

export const getAllBlogArticles            = createAction('[Blog] Get All Blog Articles');
export const getAllBlogArticlesSuccess     = createAction('[Blog] Get All Blog Articles Success', props<{ blogArticles: IContent[] }>());
export const getAllBlogArticlesFailed      = createAction('[Blog] Get All Blog Articles Failed', props<any>());

export const createBlogArticle            = createAction('[Blog] Create Blog Article', props<{ blogArticle: IContent }>());
export const createBlogArticleSuccess     = createAction('[Blog] Create Blog Article Success', props<{ blogArticle: IContent }>());
export const createBlogArticleFailed      = createAction('[Blog] Create Blog Article Failed', props<any>());

export const editBlogArticle            = createAction('[Blog] Edit Blog Article', props<{ blogArticle: IContent }>());
export const editBlogArticleSuccess     = createAction('[Blog] Edit Blog Article Success', props<{ blogArticle: IContent }>());
export const editBlogArticleFailed      = createAction('[Blog] Edit Blog Article Failed', props<any>());
