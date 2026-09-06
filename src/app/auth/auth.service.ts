import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface SigninResponse {
  tokenValue: string;
  userId: number | string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  url = environment.apiBaseUrl + '/api/auth';
  private loggedIn$ = new Subject<any>();
  constructor(private http: HttpClient) { }

  GetLoggedInSubject() {
    return this.loggedIn$;
  }

  nextLoggedInValue(isLoggedIn: boolean) {
    this.loggedIn$.next(isLoggedIn);
  }

  userSignup(name: string, email: string, password: string) {
    const body = {
      firstname: name,
      email,
      password
    };

    return this.http.post(this.url + '/signup', body);
  }


  userSignin(email: string, password: string) {
    const body = {
      email,
      password
    };
    return this.http.post<SigninResponse>(this.url + '/login', body);
  }

  validate() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    return this.http.post(this.url + '/validate', {}, httpOptions);
  }
}

