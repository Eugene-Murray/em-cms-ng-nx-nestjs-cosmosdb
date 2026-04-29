import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { IAppState } from '../../../store/models';
import { selectArticle } from '../../../store/selectors';
import { getAllBlogArticles } from '../../../store/actions/blog.actions';

@Component({
  selector: 'em-cms-blog-article',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-article.component.html',
  styleUrls: ['./blog-article.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogArticleComponent implements OnInit {
  contentId: string = '';
  articleImage: string | undefined = '';
  title: string | undefined = '';
  subTitle: string | undefined = '';
  createdAt: Date | undefined = new Date();
  articleHtml: string | undefined = '';
  tags: string[] | undefined = [];

  constructor(private route: ActivatedRoute, private store: Store<IAppState>, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {

    this.route.params.subscribe(params => {

      this.contentId = params['id']
    });



    this.store.select(selectArticle(this.contentId)).subscribe((article: any) => {
      if (!article) {
        this.store.dispatch(getAllBlogArticles());
      } else {
        this.articleImage = article?.urlOfContent;
        this.title = article?.title;
        this.subTitle = article?.subTitle;
        this.createdAt = article?.createdAt;
        this.tags = article?.tags;
        this.articleHtml = article?.article.join('');
        this.cd.detectChanges();
      }
    });
  }
}
