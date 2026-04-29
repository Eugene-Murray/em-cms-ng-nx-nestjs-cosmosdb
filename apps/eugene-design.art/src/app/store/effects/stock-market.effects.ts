import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { IAppState } from '../models';
import * as stockMarketActions from '../actions/stock-market.actions';
import { StockMarketService } from '../services/stock-market.service';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class StockMarketEffects {
  constructor(
    private actions$: Actions,
    private stockMarketService: StockMarketService,
    private store: Store<IAppState>
  ) {}

  getTradeAlerts$ = createEffect(() => this.actions$.pipe(
    ofType(stockMarketActions.getTradeAlerts),
    switchMap((data) => this.stockMarketService.getTradeAlerts().pipe(
      map(response => stockMarketActions.getTradeAlertsSuccess({ alerts: response })),
      catchError(err => of(stockMarketActions.getTradeAlertsFailed(err)))
    ))
  ));

  getBingNews$ = createEffect(() => this.actions$.pipe(
    ofType(stockMarketActions.getStockMarketBingNews), // Yahoo! Tech Financial News // Web Design trends for 2023
    switchMap((data) => this.stockMarketService.getBingNews(data.searchCriteria).pipe(
      map(response => stockMarketActions.getStockMarketBingNewsSuccess({ news: response })),
      catchError(err => of(stockMarketActions.getStockMarketBingNewsFailed(err)))
    ))
  ));
}
