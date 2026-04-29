import { createSelector } from "@ngrx/store";
import { IStockMarketState } from "../models";
import { selectStockMarketState } from "./app-state.selectors";

export const selectIsTradeAlertsLoading   = createSelector(selectStockMarketState, (stockMarketState) => stockMarketState.loadingTradeAlerts);

export const selectTradeAlerts  = createSelector(selectStockMarketState, (stockMarketState: IStockMarketState) => {
  return stockMarketState.tradeAlerts;
});

export const selectIsBingNewsLoading   = createSelector(selectStockMarketState, (stockMarketState) => stockMarketState.loadingBingNews);

export const selectBingNews  = createSelector(selectStockMarketState, (stockMarketState: IStockMarketState) => {
  return stockMarketState.bingNews;
});
