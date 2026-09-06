import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

export interface CartResponse {
  items: Array<{
    id: number;
    quantity: number;
    product: {
      id: number;
      price: number;
      [key: string]: any;
    };
  }>;
}

export interface CheckoutResponse {
  id: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  url = environment.apiBaseUrl + '/api/store/cart/';
  constructor(private http: HttpClient) { }

  getCart() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    return this.http.get<CartResponse>(this.url + 'user/' + sessionStorage.userId, httpOptions);
  }

  createOrder(address: string) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    const body = {
      // tslint:disable-next-line:no-construct
      userId: new Number(sessionStorage.userId),
      address
    };
    return this.http.post<CheckoutResponse>(environment.apiBaseUrl + '/api/store/orders/checkout', body, httpOptions);
  }

  addToCart(productId: number, quantity: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    const body = {
      productId,
      quantity
    };

    return this.http.post(this.url + 'user/' + sessionStorage.userId + '/add-item', body, httpOptions);
  }

  updateCartItem(cartItemId: number, quantity: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    const body = {
      cartItemId,
      quantity
    };

    return this.http.put(this.url + 'user/' + sessionStorage.userId + '/item', body, httpOptions);
  }


  deleteCartItem(cartItemId: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    return this.http.delete(this.url + 'user/' + sessionStorage.userId + '/item/' + cartItemId, httpOptions);
  }

  deleteCart(cartId: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: sessionStorage.getItem('token') || ''
      })
    };

    return this.http.delete(this.url + '/' + cartId, httpOptions);
  }

  initialPayment(orderId: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || ''),
        'Content-Type': 'application/json'
      }),
      responseType: 'text' as 'json'
    };
    const body = {
      orderId,
      callbackUrl: 'http://localhost:4200/home/order/history?session_id={CHECKOUT_SESSION_ID}'
    };
    return this.http.post(environment.apiBaseUrl + '/api/payment/payments', body, httpOptions) as any;
  }
}
