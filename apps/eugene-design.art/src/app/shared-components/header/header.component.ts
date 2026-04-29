import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { HttpClientModule } from '@angular/common/http';
import { IAppState } from '../../store/models';
import { Store } from '@ngrx/store';
import { selectCurrentUser } from '../../store/selectors/current-user.selectors';
// import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'em-cms-header',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterLink],
  providers: [AuthService],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  //changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  // user$ = this.authService.currentUser;
  currentUser: any

  constructor(public authService: AuthService, private router: Router, private store: Store<IAppState>) {}

  ngOnInit(): void {
    // TODO: why is behavior subject not working?
    // this.authService.currentUser.subscribe((user) => {
    //   console.log('HEADER', user);
    // });

    this.authService.currentUserSubject.subscribe((user) => { console.log('HEADER', user); } );

    // TODO: why is the selector not working?
    this.store.select('currentUserState').subscribe((user) => {
      this.currentUser = user?.currentUser;
    });
  }

  // loginWithRedirect() {
  //   this.authService.loginWithRedirect();
  // }

  // logout() {
  //   this.authService.logout();
  //   this.router.navigate(['/home']);
  // }

  login() {
    this.router.navigate(['/login']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/home']);
  }
}
