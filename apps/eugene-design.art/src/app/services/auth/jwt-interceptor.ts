import {
	HttpInterceptor,
	HttpRequest,
	HttpHandler,
	HttpEvent,
	HTTP_INTERCEPTORS
} from '@angular/common/http';
import { Observable, single } from 'rxjs';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { IAppState } from '../../store/models';
import { Store } from '@ngrx/store';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
	currentUser: any;
	constructor(private authService: AuthService, private store: Store<IAppState>) {
    this.store.select('currentUserState').subscribe((user) => {
      this.currentUser = user?.currentUser;
    });
  }

	intercept(
		request: HttpRequest<any>,
		next: HttpHandler
	): Observable<HttpEvent<any>> {
		// add authorization header with jwt token if available
		// TODO: get rid of behavior subject
    //const currentUser = this.authService.currentUserValue;
    // const currentUser = this.store.select('currentUserState')
		if (this.currentUser && this.currentUser.access_token) {
			request = request.clone({
				setHeaders: {
					Authorization: `Bearer ${this.currentUser.access_token}`
				}
			});
		}

		return next.handle(request);
	}
}

export const jwtInterceptorProvider = {
	provide: HTTP_INTERCEPTORS,
	useClass: JwtInterceptor,
	multi: true
};
