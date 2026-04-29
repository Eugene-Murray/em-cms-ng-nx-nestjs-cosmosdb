import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { getStockMarketBingNews } from '../../store';
import { Store } from '@ngrx/store';
import { IAppState } from '../../store/models';
import { selectBingNews, selectIsBingNewsLoading } from '../../store/selectors';
import { cloneDeep } from 'lodash';

@Component({
  selector: 'em-cms-web-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './web-news.component.html',
  styleUrls: ['./web-news.component.scss'],
})
export class WebNewsComponent implements OnInit {
  currentYear: number = new Date().getFullYear();
  bingNewsArticles: any[] = [];
  bingNewsArticleTopics: string[] = [];
  jsLibList: any[] = [];
  selectedTopic = `Web Design Trends for ${this.currentYear}`;

  private destroyed$ = new Subject();

  constructor(private store: Store<IAppState>) {}

  ngOnInit(): void {
    this.bingNewsArticleTopics = [
      `Web Design Trends for ${this.currentYear}`,
      'Whats new in Angular',
      'Whats new in CSS3',
      'Whats new in HTML5',
      'Whats new in JavaScript',
      'Whats new in TypeScript',
      'Whats new in C#',
      'Whats new in .Net',
      'Whats new in Adobe Creative Cloud',
      'Whats new in NodeJS',
      'Whats new in NestJS',
      'Whats new in Azure',
      'Whats new in Jamstack',
      'Whats new in GitHub',
      'Whats new in Asp.Net Blazor',
      `Web Development Trends for ${this.currentYear}`,
    ];
    this.store
      .select(selectIsBingNewsLoading)
      .pipe(takeUntil(this.destroyed$))
      .subscribe(() => {
        // TODO: why am i doing this subscription?
        // console.warn(data);
      });

    this.store
      .select(selectBingNews)
      .pipe(takeUntil(this.destroyed$))
      .subscribe((bingNews: unknown[]) => {
        this.bingNewsArticles = cloneDeep(bingNews);
        this.bingNewsArticles.sort((a, b) => {
          // if (b.datePublished && a.datePublished) {
          //   return new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime();
          // }
          return new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime();
        });
      });

    this.store.dispatch(
      getStockMarketBingNews({
        searchCriteria: `Web Design Trends for ${this.currentYear}`,
      }),
    );

    this.jsLibList = [
      {
        name: 'PNPM',
        shortDescription: '',
        description: '',
        rating: '',
        url: '',
        thumbnailUrl: '',
        tags: [],
      },
      {
        name: 'Vitejs',
        shortDescription: '',
        description: '',
        rating: '',
        url: '',
        thumbnailUrl: '',
        tags: [],
      },
      {
        name: 'Qwik',
        shortDescription: '',
        description: '',
        rating: '',
        url: '',
        thumbnailUrl: '',
        tags: [],
      },
      {
        name: 'Nest.js',
        shortDescription: '',
        description: '',
        rating: '',
        url: '',
        thumbnailUrl: '',
        tags: [],
      },
      {
        name: 'Astro.js',
        shortDescription: '',
        description: '',
        rating: '',
        url: '',
        thumbnailUrl: '',
        tags: [],
      },
    ];
  }

  onSelectTopic(topic: string) {
    this.selectedTopic = topic;
    this.store.dispatch(getStockMarketBingNews({ searchCriteria: topic }));
  }
}
