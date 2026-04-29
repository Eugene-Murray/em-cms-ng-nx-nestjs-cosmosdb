import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IDashboardOptions, IDashboard, IWidget } from '@em-cms/em-models';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private httpClient: HttpClient) { }

  public getDashboardConfiguaration(websiteName: string, siteSection: string): Observable<IDashboardOptions[]> {
    return this.httpClient.get<IDashboardOptions[]>(`${environment.api}/widget`);
  }

  public getAllDashboards(): Observable<IDashboard[]> {
    return this.httpClient.get<IDashboard[]>(`${environment.api}/widget`);
  }

  public getAllDashboardsBySiteName(siteName: string): Observable<IDashboard[]> {
    return this.httpClient.get<IDashboard[]>(`${environment.api}/dashboard?siteName=${siteName}`);
  }

  public createDashboard(): Observable<IDashboard> {
    return this.httpClient.get<IDashboard>(`${environment.api}/widget`);
  }

  public saveSelectedDashboardWithWidgets(dashboard: IDashboard | undefined): Observable<IDashboard> {
    return this.httpClient.put<IDashboard>(`${environment.api}/dashboard`, dashboard);
  }

  public deleteDashboard(): Observable<string> {
    return this.httpClient.get<string>(`${environment.api}/widget`);
  }

  public getAllWidgets(): Observable<IWidget[]> {
    return this.httpClient.get<IWidget[]>(`${environment.api}/widget`);
  }

  public getAllWidgetsBySiteName(siteName: string): Observable<IWidget[]> {
    return this.httpClient.get<IWidget[]>(`${environment.api}/widget?siteName=${siteName}`);
  }

  public createWidget(): Observable<IWidget> {
    return this.httpClient.get<IWidget>(`${environment.api}/widget`);
  }

  public editWidget(): Observable<IWidget> {
    return this.httpClient.get<IWidget>(`${environment.api}/widget`);
  }

  public deleteWidget(): Observable<string> {
    return this.httpClient.get<string>(`${environment.api}/widget`);
  }
}
