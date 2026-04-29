import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { IUser, UserRoles } from '@em-cms/em-models';
import { IAppState } from '../../../../store/models';
import { selectGetAllUsers } from '../../../../store/selectors/admin/admin-users.selectors';
import { createUser, deleteUser, editUser, getAllUsers } from '../../../../store';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'em-cms-manage-users',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageUsersComponent implements OnInit {
  createEditUserForm: FormGroup = new FormGroup({});
  users: IUser[] = [];
  userRoles = UserRoles;
  private destroyed$ = new Subject();

  constructor(private store: Store<IAppState>, private formBuilder: FormBuilder, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.setupCreateUserForm();

    this.store.select(selectGetAllUsers)
    .pipe(takeUntil(this.destroyed$))
    .subscribe((users) => {
      this.users = users;
      this.cd.markForCheck();
    });

    this.store.dispatch(getAllUsers());
  }

  addUser(): void {
    //this.submitted = true;
		if (this.createEditUserForm.invalid) {
			return;
		}
    const user: IUser = {
      siteName: this.createEditUserForm.controls['siteName'].value,
      firstName: this.createEditUserForm.controls['firstName'].value,
      lastName: this.createEditUserForm.controls['lastName'].value,
      email: this.createEditUserForm.controls['email'].value,
      passwordString: this.createEditUserForm.controls['password'].value,
      userRole: this.createEditUserForm.controls['userRole'].value,
    };
    this.store.dispatch(createUser({ user }));
  }

  deleteUser(userId: string | undefined): void {
    if (!userId) return;
    this.store.dispatch(deleteUser({ userId }));
  }

  editUser(): void {
    //this.submitted = true;
		if (this.createEditUserForm.invalid) {
			return;
		}
    const user: IUser = {
      siteId: this.createEditUserForm.controls['siteId'].value,
      siteName: this.createEditUserForm.controls['siteName'].value,
      userId: this.createEditUserForm.controls['userId'].value,
      firstName: this.createEditUserForm.controls['firstName'].value,
      lastName: this.createEditUserForm.controls['lastName'].value,
      email: this.createEditUserForm.controls['email'].value,
      passwordString: this.createEditUserForm.controls['password'].value,
      userRole: this.createEditUserForm.controls['userRole'].value,
    };
    this.store.dispatch(editUser({ user }));
   }

   setupCreateUserForm(): void {
    this.createEditUserForm = this.formBuilder.group({
      siteId: [''],
      siteName: ['', Validators.required],
      userId: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', Validators.required],
      password: [''],
      userRole: ['', Validators.required]
		});
   }

   onSubmit(): void {
    if (this.createEditUserForm.controls['userId'].value === '') {
      this.addUser();
    } else {
      this.editUser();
    }
   }

   selectUser(user: IUser): void {
      this.createEditUserForm.controls['siteId'].setValue(user.siteId);
      this.createEditUserForm.controls['siteName'].setValue(user.siteName);
      this.createEditUserForm.controls['userId'].setValue(user.userId);
      this.createEditUserForm.controls['firstName'].setValue(user.firstName);
      this.createEditUserForm.controls['lastName'].setValue(user.lastName);
      this.createEditUserForm.controls['email'].setValue(user.email);
      this.createEditUserForm.controls['password'].setValue(user.passwordString);
      this.createEditUserForm.controls['userRole'].setValue(user.userRole);
   }
}
