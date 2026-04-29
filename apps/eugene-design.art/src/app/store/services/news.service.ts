import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class NewsService {

  constructor(private httpClient: HttpClient) { }

  getBingNews(query: string): Observable<unknown> {
    return this.httpClient.get<unknown[]>(`${environment.bingNewsApi}${query}`, {
      headers: { "Ocp-Apim-Subscription-Key": environment.bing_news_SUBSCRIPTION_KEY }
    });
  }
}


