import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject, Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  url = '/api/auth';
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
    return this.http.post(this.url + '/login', body);
  }

  validate() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    return this.http.post('http://localhost:8081' + '/validate', {}, httpOptions);
  }
}

