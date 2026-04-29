import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StockMarketService {

  constructor(private httpClient: HttpClient) { }

  public getTradeAlerts(): Observable<any[]> {
    return this.httpClient.get<any[]>(`https://tradealert.azurewebsites.net/api/GetTradeAlerts`);
  }

  getBingNews(query: string): Observable<any> {
    return this.httpClient.get<any[]>(`https://api.bing.microsoft.com/v7.0/search?q= ${query}`, {
      headers: { "Ocp-Apim-Subscription-Key": environment.bing_news_SUBSCRIPTION_KEY }
    });
  }
}


