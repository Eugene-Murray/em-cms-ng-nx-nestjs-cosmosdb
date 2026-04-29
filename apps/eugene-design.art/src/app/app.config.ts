import { ApplicationConfig, enableProdMode } from '@angular/core';
import {
  provideRouter,
  withEnabledBlockingInitialNavigation,
} from '@angular/router';
import { appRoutes } from './app.routes';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { provideStore } from '@ngrx/store';
import * as fromStore from './store/index';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { jwtInterceptorProvider } from './services/auth/jwt-interceptor';
import { errorInterceptorProvider } from './services/auth/error.interceptor';

if (environment.production) {
  enableProdMode();
}
//   auth: {
//     domain: 'dev-r55wmgb3.eu.auth0.com',
//     clientId: '6vwAcUyveofsNFtcgbWSyISUinzrFTwO',
//     authorizationParams: {
//       audience: 'https://em-nest-api.com',
//       redirect_uri: window.location.origin,
//     },
//     apiUri: 'http://localhost:3001',
//     appUri: 'http://localhost:4200',
//     errorPath: '/error',
//   },
//   httpInterceptor: {
//     allowedList: [`${'http://localhost:3001'}/*`],
//   },
// };

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes, withEnabledBlockingInitialNavigation()),
    provideHttpClient(withInterceptorsFromDi()),
    jwtInterceptorProvider,
    errorInterceptorProvider,
    provideStore({
      currentUserState: fromStore.currentUserReducers,
      stockMarketState: fromStore.stockMarketReducers,
      dashboardState: fromStore.dashboardReducers,
      newsState: fromStore.newsReducers,
      adminUsersState: fromStore.adminUsersReducers,
      adminSitesState: fromStore.adminSitesReducers,
      blogState: fromStore.blogReducers,
    },{
      metaReducers: !environment.production ? [] : [],
      runtimeChecks: {
        strictActionImmutability: true,
        strictStateImmutability: true,
      },
    }),
    provideEffects([
      fromStore.StockMarketEffects,
      fromStore.DashboardEffects,
      fromStore.NewsEffects,
      fromStore.AdminUsersEffects,
      fromStore.AdminSitesEffects,
      fromStore.BlogEffects,
    ]),
    !environment.production ? provideStoreDevtools() : [],
  ],
};

