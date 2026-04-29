import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { IAdminCreateEditSiteDto, IAdminGetAllSitesDto, ISite } from '@em-cms/em-models';

@Injectable({
  providedIn: 'root',
})
export class AdminSitesService {

  constructor(private httpClient: HttpClient) { }

  getAllSites(): Observable<IAdminGetAllSitesDto> {
    return this.httpClient.get<IAdminGetAllSitesDto>(`${environment.api}/admin/sites`,
    { headers: { 'Content-Type': 'application/json' } });
  }

  createSite(site: ISite): Observable<IAdminCreateEditSiteDto> {
    return this.httpClient.post<IAdminCreateEditSiteDto>(`${environment.api}/admin/sites`,
    {
      site
    },
    { headers: { 'Content-Type': 'application/json' } });
  }

  editSite(site: ISite): Observable<IAdminCreateEditSiteDto> {
    return this.httpClient.put<IAdminCreateEditSiteDto>(`${environment.api}/admin/sites`,
    {
      site
    },
    { headers: { 'Content-Type': 'application/json' } });
  }

  deleteSite(siteId: string): Observable<boolean> {
    return this.httpClient.delete<boolean>(`${environment.api}/admin/sites/${siteId}`);
  }
}


