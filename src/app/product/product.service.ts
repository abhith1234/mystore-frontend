
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  url = '/api/store';
  constructor(private http: HttpClient) { }

  getProducts(categoryId: number, brandId: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        token: sessionStorage.getItem('token') || ''
      })
    };
    // console.log(`category:${categoryId} and brand:${brandId}`)
    const body = {
      categoryId,
      brandId
    };

    // console.log('in getProducts')

    return this.http.post(this.url + '/filter', body, httpOptions);
  }


  getSearchedProducts(text: string, category = '', brand = '') {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    const body = {
      query: text,
      category,
      brand,
      pageSize: 10,
      pageNumber: 0,

    };
    return this.http.post(this.url + '/search', body, httpOptions);

  }



  getCategories() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    // console.log(sessionStorage['token'])
    return this.http.get(this.url + '/category', httpOptions);
  }

  getBrands() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    return this.http.get(this.url + '/brand', httpOptions);
  }
}
