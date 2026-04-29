import { Action, createReducer, on } from '@ngrx/store';
import * as actions from '../actions/stock-market.actions';
import { IStockMarketState } from '../models';


export const stockMarketInitialState: IStockMarketState = {
  tradeAlerts: [],
  bingNews: [],
  loadingTradeAlerts: false,
  loadingBingNews: false
};

const reducer = createReducer(
  stockMarketInitialState,
  // TradeAlerts
  on(actions.getTradeAlerts, (state, action): IStockMarketState => {
    return {
      ...state,
      loadingTradeAlerts: true
    };
  }),
  on(actions.getTradeAlertsSuccess, (state, action): IStockMarketState => {
    return {
      ...state,
      tradeAlerts: action.alerts,
      loadingTradeAlerts: false
    };
  }),
  on(actions.getTradeAlertsFailed, (state, error): IStockMarketState => {
    console.log(error);
    return {
      ...state,
      loadingTradeAlerts: false
    };
  }),

  // BingNews
  on(actions.getStockMarketBingNews, (state, action): IStockMarketState => {
    return {
      ...state,
      loadingBingNews: true
    };
  }),
  on(actions.getStockMarketBingNewsSuccess, (state, action): IStockMarketState => {
    return {
      ...state,
      bingNews: action.news.webPages.value,
      loadingBingNews: false
    };
  }),
  on(actions.getStockMarketBingNewsFailed, (state, error): IStockMarketState => {
    console.log(error);
    return {
      ...state,
      loadingBingNews: false
    };
  }),
);

export function stockMarketReducers(state: IStockMarketState | undefined, action: Action): IStockMarketState {
  return reducer(state, action);
}
