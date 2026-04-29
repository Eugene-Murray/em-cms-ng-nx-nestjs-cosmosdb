import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable, map } from 'rxjs';
import { IAppState } from '../../../../../store/models';
import { IContent } from '@em-cms/em-models';
import {
  selectBlogArticles,
  selectIsBlogArticlesLoading,
} from '../../../../../store/selectors';
import { getAllBlogArticles } from '../../../../../store/actions/blog.actions';
import { cloneDeep } from 'lodash';
import { NavigationExtras, Router } from '@angular/router';

@Component({
  selector: 'em-cms-manage-blog-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-blog-list.component.html',
  styleUrls: ['./manage-blog-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageBlogListComponent implements OnInit {
  innerHtml = '';
  content$: Observable<any[]> = new Observable();
  isBlogArticlesLoading$: Observable<boolean> = new Observable();

  constructor(
    private router: Router,
    private store: Store<IAppState>,
  ) {}

  ngOnInit(): void {
    this.store.dispatch(getAllBlogArticles());

    this.isBlogArticlesLoading$ = this.store.select(
      selectIsBlogArticlesLoading,
    );
    this.content$ = this.store.select(selectBlogArticles).pipe(
      map((contents: IContent[]) => {
        const blogArticles = cloneDeep(contents);
        blogArticles.forEach((blogArticle) => {
          blogArticle.articleHtml = blogArticle?.article
            ?.join()
            .replace(/,/g, '');
        });
        const contentsRows: any[] = [];
        if (blogArticles.length > 2) {
          const size = 2;
          while (blogArticles.length > 0)
            contentsRows.push(blogArticles.splice(0, size));
        } else {
          contentsRows.push(blogArticles);
        }
        return contentsRows;
      }),
    );
    // this.content$ = this.contentService.getContentColumns("eugene-design.art", "blog");
  }

  onEditArticle(blogPost: IContent): void {
    const navigationExtras: NavigationExtras = {
      queryParams: {
        contentId: blogPost.contentId,
      },
    };
    this.router.navigate(
      ['admin-dashboard/manage-blog/edit-article'],
      navigationExtras,
    );
  }

  onCreateArticle(): void {
    this.router.navigate(
      ['admin-dashboard/manage-blog/edit-article']
    );
  }
}
