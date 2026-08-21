import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }
  url = 'http://localhost:8081/user';

  getUserAddresses() {
    const httpOptions = {
      headers: {
        Authorization: sessionStorage.token
      }
    };
    return this.http.get(`${this.url}/addresses`, httpOptions);
  }

  addAddress(street: string, city: string, state: string, country: string, zipCode: string) {
    const httpOptions = {
      headers: {
        Authorization: sessionStorage.token
      }
    };
    const body = {
      street,
      city,
      state,
      zipCode,
      country
    };
    return this.http.post(`${this.url}/address`, body, httpOptions);
  }

  updateAddress(street: string, city: string, state: string, country: string, zipCode: string, id: number) {
    const httpOptions = {
      headers: {
        Authorization: sessionStorage.token
      }
    };
    const body = {
      street,
      city,
      state,
      zipCode,
      country,
      id
    };
    return this.http.put(`${this.url}/address`, body, httpOptions);
  }

  deleteAddress(addressId: number) {
    const httpOptions = {
      headers: {
        Authorization: sessionStorage.token
      }
    };
    return this.http.delete(`${this.url}/addresses/${addressId}`, httpOptions);
  }
}
