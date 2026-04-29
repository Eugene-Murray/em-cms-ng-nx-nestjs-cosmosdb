import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { ISite } from '@em-cms/em-models';
import { IAppState } from '../../../../store/models';
import { createSite, deleteSite, editSite, getAllSites, getAllUsers } from '../../../../store';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { selectGetAllSites } from '../../../../store/selectors/admin/admin-sites.selectors';

@Component({
  selector: 'em-cms-manage-sites',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './manage-sites.component.html',
  styleUrls: ['./manage-sites.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageSitesComponent implements OnInit {
  createEditForm: FormGroup = new FormGroup({});
  sites: ISite[] = [];
  private destroyed$ = new Subject();

  constructor(private store: Store<IAppState>, private formBuilder: FormBuilder, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.setupCreateSitesForm();

    this.store.select(selectGetAllSites)
    .pipe(takeUntil(this.destroyed$))
    .subscribe((sites) => {
      this.sites = sites;
      this.cd.markForCheck();
    });

    this.store.dispatch(getAllSites());
  }

  addSite(): void {
    //this.submitted = true;
		if (this.createEditForm.invalid) {
			return;
		}
    const site: ISite = {
      siteName: this.createEditForm.controls['siteName'].value,
      siteType: this.createEditForm.controls['siteType'].value,
    };
    this.store.dispatch(createSite({ site }));
  }

  deleteSite(siteId: string | undefined): void {
    if (!siteId) return;
    this.store.dispatch(deleteSite({ siteId }));
  }

  editSite(): void {
    //this.submitted = true;
		if (this.createEditForm.invalid) {
			return;
		}
    const site: ISite = {
      siteName: this.createEditForm.controls['siteName'].value,
      siteType: this.createEditForm.controls['siteType'].value,
    };
    this.store.dispatch(editSite({ site }));
   }

   setupCreateSitesForm(): void {
    this.createEditForm = this.formBuilder.group({
      siteId: [''],
      siteName: ['', Validators.required],
      siteType: ['', Validators.required],
      createdAt: [''],
      updatedAt: [''],
		});
   }

   onSubmit(): void {
    if (this.createEditForm.controls['siteId'].value === '') {
      this.addSite();
    } else {
      this.editSite();
    }
   }

   selectSite(site: ISite): void {
      this.createEditForm.controls['siteId'].setValue(site.siteId);
      this.createEditForm.controls['siteName'].setValue(site.siteName);
      this.createEditForm.controls['siteType'].setValue(site.siteType);
   }
}
