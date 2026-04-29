import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { first } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'em-cms-login',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup = new FormGroup({});
	submitted = false;
	returnUrl = '/admin-dashboard';
	error = '';

  constructor(
		private formBuilder: FormBuilder,
		private route: ActivatedRoute,
		private router: Router,
		private authService: AuthService
	) {}

	ngOnInit() {
		this.authService.currentUser.subscribe((user) => {
			console.log('user', user);
		});

		this.loginForm = this.formBuilder.group({
			email: ['', Validators.required],
			password: ['', Validators.required]
		});

		// reset login status
		this.authService.logout();

		// get return url from route parameters or default to '/'
		this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
	}

	get f() {
		return this.loginForm.controls;
	}

	onSubmit() {
		this.submitted = true;
		// Stop here if form is invalid
		if (this.loginForm.invalid) {
			return;
		}
		this.authService
			.login(this.f['email'].value, this.f['password'].value)
			.pipe(first())
			.subscribe((currentUser: any) => {
        // TODO: give currentUser a type and do we .next ?
        this.authService.currentUserSubject.next(currentUser);
				this.router.navigate([this.returnUrl]);
			});
	}


}
