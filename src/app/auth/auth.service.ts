import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  url = 'http://localhost:8081';
  constructor(private http: HttpClient) { }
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
}

