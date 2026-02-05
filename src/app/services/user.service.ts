import { Injectable } from '@angular/core';
import { User } from '../classes/user';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  userBasePath = environment.BASE_PATH + 'user';

  constructor(private _http:HttpClient) { }

  // register
  insert(user: User): Observable<User> {
    return this._http.post<User>(
      `${this.userBasePath}/insert`,
      user
    );
  }

  // view all users
  views(): Observable<User[]> {
    return this._http.get<User[]>(
      `${this.userBasePath}/views`
    );
  }

  // login
  confirmUser(user: User): Observable<User> {
    return this._http.post<User>(
      `${this.userBasePath}/login`,
      user
    );
  }

  // change password
  changePassword(user: User, newPassword: string): Observable<any> {
    return this._http.put(
      `${this.userBasePath}/change/${newPassword}`,
      user
    );
  }

  // forget password
  forgetPassword(id: number): Observable<any> {
    return this._http.get(
      `${this.userBasePath}/forget_password/${id}`
    );
  }

  // reset password
  resetPassword(user: User): Observable<any> {
    return this._http.post(
      `${this.userBasePath}/reset_password`,
      user
    );
  }

  // feedback
  view(username: string): Observable<any> {
    return this._http.get(
      `${this.userBasePath}/feedback/${username}`
    );
  }

}
