import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }
  url = environment.apiBaseUrl + '/api/auth/user';

  getUserAddresses() {
    const httpOptions = {
      headers: {
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      }
    };
    return this.http.get(`${this.url}/addresses`, httpOptions);
  }

  addAddress(street: string, city: string, state: string, country: string, zipCode: string) {
    const httpOptions = {
      headers: {
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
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
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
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
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      }
    };
    return this.http.delete(`${this.url}/addresses/${addressId}`, httpOptions);
  }
}
