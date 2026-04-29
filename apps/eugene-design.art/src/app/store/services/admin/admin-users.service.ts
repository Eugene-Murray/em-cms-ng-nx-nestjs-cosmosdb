import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { IAdminCreateUserDto, IAdminEditUserDto, IAdminGetAllUsersDto, IUser } from '@em-cms/em-models';

@Injectable({
  providedIn: 'root',
})
export class AdminUsersService {

  constructor(private httpClient: HttpClient) { }

  getAllUsers(): Observable<IAdminGetAllUsersDto> {
    return this.httpClient.get<IAdminGetAllUsersDto>(`${environment.api}/admin/users`,
    { headers: { 'Content-Type': 'application/json' } });
    // localStorage.setItem('currentUser'
  }

  createUser(user: IUser): Observable<IAdminCreateUserDto> {
    return this.httpClient.post<IAdminCreateUserDto>(`${environment.api}/admin/users`,
    {
      user
    },
    { headers: { 'Content-Type': 'application/json' } });
  }

  editUser(user: IUser): Observable<IAdminEditUserDto> {
    return this.httpClient.put<IAdminEditUserDto>(`${environment.api}/admin/users`,
    {
      user
    },
    { headers: { 'Content-Type': 'application/json' } });
  }

  deleteUser(userId: string): Observable<boolean> {
    return this.httpClient.delete<boolean>(`${environment.api}/admin/users/${userId}`);
  }
}


