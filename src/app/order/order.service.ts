import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  url = 'http://localhost:8080/orders/';
  constructor(private http: HttpClient) { }

  getAllOrders() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: sessionStorage.token
      })
    };
    return this.http.get(this.url + 'user/' + sessionStorage.getItem('userId'), httpOptions);
  }

  createOrder(address: string) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: sessionStorage.token
      })
    };
    const body = {
      userId: sessionStorage.getItem('userId'),
      address
    };
    return this.http.post(this.url, body, httpOptions);
  }

  cancelOrder(orderId: string) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: sessionStorage.token
      })
    };
    return this.http.delete(this.url + orderId, httpOptions);
  }
}
