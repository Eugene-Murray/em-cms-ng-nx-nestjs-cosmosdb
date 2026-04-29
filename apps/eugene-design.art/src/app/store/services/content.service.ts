import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { map, Observable, shareReplay } from 'rxjs';
import { IContent } from '@em-cms/em-models';

@Injectable({
  providedIn: 'root',
})
export class ContentService {
  constructor(private http: HttpClient) {}

  getContent(): Observable<IContent[]> {
    return this.http
      .get<IContent[]>(`${environment.api}/content`)
      .pipe(shareReplay(1));
  }

  getContentBySiteNameAndSection(siteName: string, siteSection: string): Observable<IContent[]> {
    return this.http
      .get<IContent[]>(`${environment.api}/content/${siteName}/${siteSection}`)
      .pipe(shareReplay(1));
  }

  getContentColumns(siteName: string, siteSection: string): Observable<any[]> {
    return this.http
      .get<IContent[]>(`${environment.api}/content/${siteName}/${siteSection}`)
      .pipe(
        map((contents) => {
          contents.forEach((content) => {
            content.articleHtml = content?.article?.join().replace(/,/g, '');
          });

          const contentsRows: any[] = [];
          if (contents.length > 3) {
            const size = 3;
            while (contents.length > 0)
              contentsRows.push(contents.splice(0, size));
          } else {
            contentsRows.push(contents);
          }
          return contentsRows;
        }),
        shareReplay(1)
      );
  }

  createContent(): Observable<IContent> {
    return this.http
      .post<IContent>(`${environment.api}/content`, {})
      .pipe(shareReplay(1));
  }

  editContent(): Observable<IContent> {
    return this.http
      .put<IContent>(`${environment.api}/content`, {})
      .pipe(shareReplay(1));
  }
}
