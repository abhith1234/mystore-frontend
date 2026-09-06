import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  url = environment.apiBaseUrl + '/api/store/orders/';
  constructor(private http: HttpClient) { }

  getAllOrders() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    return this.http.get(this.url + 'user/' + sessionStorage.getItem('userId'), httpOptions);
  }

  createOrder(address: string) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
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
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    return this.http.delete(this.url + orderId, httpOptions);
  }

  verifyPayment(sessionId: string) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    return this.http.get(environment.apiBaseUrl + '/api/payment/payments/verify?session_id=' + sessionId, httpOptions);
  }

  cancelOrderItem(orderItemId: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    return this.http.post(this.url + '/items/' + orderItemId + '/cancel-payment', httpOptions);
  }
}
