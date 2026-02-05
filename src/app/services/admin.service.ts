import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  
  adminBasePath = environment.BASE_PATH + 'admin';

  constructor(private _http:HttpClient) { }


  //login
  confirmAdmin(admin):Observable<any>{
    return this._http.post(`${this.adminBasePath}/login`, admin)
  }
  
  //addAdmin
  insert(admin):Observable<any>{
    return this._http.post(`${this.adminBasePath}/insert`, admin)
  }

  //adminPasswordChange
  changePassword(admin, newPassword):Observable<any>{
    return this._http.put(`${this.adminBasePath}/change/${newPassword}`, admin)
  }

  //deleteAdmin
  delete(id):Observable<any>{//username or password
    return this._http.delete(`${this.adminBasePath}/delete/${id}`)
  }
}
