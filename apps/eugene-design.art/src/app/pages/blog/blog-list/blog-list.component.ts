import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationExtras, Router, RouterModule } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { Meta } from '@angular/platform-browser';
import { ContentService } from '../../../services/content/content.service';
import * as moment from 'moment';
import { IContent } from '@em-cms/em-models';
import { Store } from '@ngrx/store';
import { IAppState } from '../../../store/models';
import { getAllBlogArticles } from '../../../store/actions/blog.actions';
import { selectBlogArticles, selectIsBlogArticlesLoading } from '../../../store/selectors';
import { cloneDeep } from 'lodash';

@Component({
  selector: 'em-cms-blog-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [ContentService],
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogListComponent implements OnInit {
  innerHtml = "";
  content$: Observable<any[]> = new Observable();
  isBlogArticlesLoading$: Observable<boolean> = new Observable();

  constructor(
    private router: Router,
    private metaTagService: Meta,
    private contentService: ContentService,
    private store: Store<IAppState>
    ) {}

  ngOnInit(): void {
    this.metaTagService.addTags([{
      name: 'keywords', content: 'Eugene Murray Web Developer/Designer Blog',
    },
    {
      name: 'robots', content: 'blog, follow',
    },
    {
      name: 'author', content: 'Eugene Murray',
    },
    {
      name: 'viewport', content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'date', content: moment('2022-05-02').format("YYYY MM DD"), scheme: 'YYYY-MM-DD',
    },
    {
      charset: 'UFT-8',
    }]);

    this.isBlogArticlesLoading$ = this.store.select(selectIsBlogArticlesLoading);
    this.content$ = this.store.select(selectBlogArticles)
    .pipe(
      tap((contents: IContent[]) => {
        if (!contents.length) {
          this.store.dispatch(getAllBlogArticles());
        }
      }),
      map((contents: IContent[]) => {
        const blogArticles = cloneDeep(contents);
        blogArticles.forEach((blogArticle) => {
          blogArticle.articleHtml = blogArticle?.article?.join().replace(/,/g, '');
          blogArticle.articleLink = `article/${blogArticle.contentId}/${blogArticle.title?.replace(/\s/g, '-') || ''}`;
        });
        const contentsRows: any[] = [];
        if (blogArticles.length > 3) {
          const size = 3;
          while (blogArticles.length > 0)
            contentsRows.push(blogArticles.splice(0, size));
        } else {
          contentsRows.push(blogArticles);
        }
        return contentsRows;
      }));
    // this.content$ = this.contentService.getContentColumns("eugene-design.art", "blog");
  }

  // onReadArticle(blogPost: IContent): void {
  //   // const navigationExtras: NavigationExtras = {
  //   //   // queryParams: {
  //   //   //   contentId: blogPost.contentId
  //   //   // },

  //   // };
  //   //const title = encodeURIComponent(blogPost.title || '');
  //   //this.router.navigate([`blog/article/${blogPost.contentId}/${title}`]);
  //   this.router.navigate([`article`]);
  // }
}
