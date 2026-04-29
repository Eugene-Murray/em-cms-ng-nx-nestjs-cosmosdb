import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { IAppState } from '../../../../../store/models';
import { selectArticle } from '../../../../../store/selectors';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ContentType, IContent } from '@em-cms/em-models';
import { createBlogArticle, editBlogArticle, getAllBlogArticles } from '../../../../../store/actions/blog.actions';

@Component({
  selector: 'em-cms-manage-blog-edit-article',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './manage-blog-edit-article.component.html',
  styleUrls: ['./manage-blog-edit-article.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageBlogEditArticleComponent implements OnInit {
  editBlogArticleForm: FormGroup = new FormGroup({});
  contentId: string = '';
  buttonMode: 'Create' | 'Edit' = 'Edit';
  articleImage: string | undefined = '';
  title: string | undefined = '';
  subTitle: string | undefined = '';
  createdAt: Date | undefined = new Date();
  articleHtml: string | undefined = '';
  tags: string[] | undefined = [];

  constructor(
    private route: ActivatedRoute,
    private store: Store<IAppState>,
    private formBuilder: FormBuilder,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.setUpEditBlogArticleForm();
    this.route.queryParams.subscribe((params) => {
      this.contentId = params['contentId'];
    });
    if (this.contentId !== '') {
      this.buttonMode = 'Edit';
      this.store
      .select(selectArticle(this.contentId))
      .subscribe((article: IContent | undefined) => {
        if (!article) {
          this.store.dispatch(getAllBlogArticles());
        } else {
          this.articleImage = article?.urlOfContent;
          this.title = article?.title;
          this.subTitle = article?.subTitle;
          this.createdAt = article?.createdAt;
          this.tags = article?.tags;
          this.articleHtml = article?.article?.join('');

          if (article) {
            this.setValuesEditBlogArticleForm(article);
          }
        }
      });
    } else {
      this.buttonMode = 'Create';
    }
    this.cd.detectChanges();
  }

  onSubmit(): void {
    if (this.editBlogArticleForm.invalid) {
      return;
    }
    const article: IContent = {
      contentId: '',
      siteId: 0,
      siteName: '',
      siteSection: '',
      contentType: ContentType.Blog,
      title: '',
      subTitle: '',
      description: '',
      article: [],
      linkToContentSite: '',
      urlOfContent: '',
      creator: '',
      tags: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      expireAt: new Date(),
    };

    this.contentId ? this.edit(article) : this.create(article);

    // const user: IUser = {
    //   siteId: this.editBlogArticleForm.controls['siteId'].value,
    //   siteName: this.editBlogArticleForm.controls['siteName'].value,
    //   userId: this.editBlogArticleForm.controls['userId'].value,
    //   firstName: this.editBlogArticleForm.controls['firstName'].value,
    //   lastName: this.editBlogArticleForm.controls['lastName'].value,
    //   email: this.editBlogArticleForm.controls['email'].value,
    //   passwordString: this.editBlogArticleForm.controls['password'].value,
    //   userRole: this.editBlogArticleForm.controls['userRole'].value,
    // };
    // this.store.dispatch(editUser({ user }));
  }

  setUpEditBlogArticleForm(): void {
    this.editBlogArticleForm = this.formBuilder.group({
      title: ['', Validators.required],
      subTitle: ['', Validators.required],
      // userId: [''],
      // firstName: ['', Validators.required],
      // lastName: ['', Validators.required],
      // email: ['', Validators.required],
      // password: [''],
      articleHtml: ['', Validators.required],
    });
  }

  setValuesEditBlogArticleForm(article: IContent): void {
    this.editBlogArticleForm.controls['title'].setValue(article.title);
    this.editBlogArticleForm.controls['subTitle'].setValue(article.subTitle);
    // this.createEditUserForm.controls['userId'].setValue(user.userId);
    // this.createEditUserForm.controls['firstName'].setValue(user.firstName);
    // this.createEditUserForm.controls['lastName'].setValue(user.lastName);
    // this.createEditUserForm.controls['email'].setValue(user.email);
    // this.createEditUserForm.controls['password'].setValue(user.passwordString);
    this.editBlogArticleForm.controls['articleHtml'].setValue(
      article?.article?.join(''),
    );
  }

  private edit(blogArticle: IContent): void {
    this.store.dispatch(editBlogArticle({ blogArticle }));
  }

  private create(blogArticle: IContent): void {
    this.store.dispatch(createBlogArticle({ blogArticle }));
  }
}
