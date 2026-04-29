import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as blogActions from '../actions/blog.actions';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ContentService } from '../services/content.service';

@Injectable()
export class BlogEffects {
  constructor(
    private actions$: Actions,
    private contentService: ContentService
  ) {}

  getBlogArticles$ = createEffect(() => this.actions$.pipe(
    ofType(blogActions.getAllBlogArticles),
    switchMap(() => this.contentService.getContentBySiteNameAndSection('eugene-design.art', 'blog').pipe(
      map(response => blogActions.getAllBlogArticlesSuccess({ blogArticles: response })),
      catchError(err => of(blogActions.getAllBlogArticlesFailed(err)))
    ))
  ));

  createBlogArticle$ = createEffect(() => this.actions$.pipe(
    ofType(blogActions.createBlogArticle),
    switchMap(() => this.contentService.createContent().pipe(
      map(response => blogActions.createBlogArticle({ blogArticle: response })),
      catchError(err => of(blogActions.getAllBlogArticlesFailed(err)))
    ))
  ));

  editBlogArticle$ = createEffect(() => this.actions$.pipe(
    ofType(blogActions.editBlogArticle),
    switchMap(() => this.contentService.editContent().pipe(
      map(response => blogActions.editBlogArticleSuccess({ blogArticle: response })),
      catchError(err => of(blogActions.editBlogArticleFailed(err)))
    ))
  ));
}
