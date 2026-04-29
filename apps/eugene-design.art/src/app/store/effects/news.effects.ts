import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as newsActions from '../actions/news.actions';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { NewsService } from '../services/news.service';

@Injectable()
export class NewsEffects {
  constructor(
    private actions$: Actions,
    private newsService: NewsService
  ) {}

  getBingNews$ = createEffect(() => this.actions$.pipe(
    ofType(newsActions.getBingNews),
    switchMap((data) => this.newsService.getBingNews(data.searchCriteria).pipe(
      map(response => { 
        console.warn('response', response);   
        newsActions.getBingNewsSuccess({ news: response });
      }),
      catchError(err => of(newsActions.getBingNewsFailed(err)))
    ))
  ));
}
