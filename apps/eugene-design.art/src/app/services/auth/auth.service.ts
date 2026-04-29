import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { Store } from '@ngrx/store';
import { IAppState } from '../../store/models';
import { currentUser as setCurrentUser } from '../../store';

export interface ApplicationUser {
	access_token: string;
	expiresIn: number;
	email: string;
}

@Injectable({
	providedIn: 'root'
})
export class AuthService {
	public currentUserSubject: BehaviorSubject<ApplicationUser | null>;
	public currentUser: Observable<ApplicationUser | null>;

	constructor(private readonly http: HttpClient, private store: Store<IAppState>) {
		const currentUser = localStorage.getItem('currentUser');
		if (currentUser) {
			this.currentUserSubject = new BehaviorSubject<ApplicationUser | null>(JSON.parse(currentUser));
      this.store.dispatch(setCurrentUser({ currentUser: JSON.parse(currentUser) }));
    } else {
			this.currentUserSubject = new BehaviorSubject<ApplicationUser | null>(null);
      //this.store.dispatch(currentUser({ currentUser: null }));
		}

		this.currentUser = this.currentUserSubject.asObservable();
	}

	public get currentUserValue(): ApplicationUser | null {
		return this.currentUserSubject.value;
	}

	login(username: string, password: string) {
		const headers = new HttpHeaders()
			.set('content-type', 'application/json')
			.set('Access-Control-Allow-Origin', '*');
		return this.http.post<any>(`${environment.api}/auth`, { username, password }, { headers }).pipe(
			map(user => {
				// login successful if there's a jwt token in the response
				if (user && user.access_token) {
					// store; user; details; and; jwt; token in local
					// storage; to; keep; user; logged in between; page; refreshes;

					localStorage.setItem('currentUser', JSON.stringify(user));
          this.currentUserSubject.next(user);
          this.store.dispatch(setCurrentUser({ currentUser: user }));
				} else {
          localStorage.removeItem('currentUser');
		      this.currentUserSubject.next(null);
          this.store.dispatch(setCurrentUser({ currentUser: null }));
        }
				return user;
			})
		);
	}

	logout() {
		// remove user from local storage to log user out
		localStorage.removeItem('currentUser');
		this.currentUserSubject.next(null);
    this.store.dispatch(setCurrentUser({ currentUser: null }));
	}
}
