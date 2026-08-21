
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  url = 'http://localhost:8080';
  constructor(private http: HttpClient) { }

  getProducts(categoryId: number, brandId: number) {
    const httpOptions = {
      headers: new HttpHeaders({
        token: sessionStorage.token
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
        Authorization: sessionStorage.token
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
        Authorization: sessionStorage.token
      })
    };

    // console.log(sessionStorage['token'])
    return this.http.get('http://localhost:8080/category', httpOptions);
  }

  getBrands() {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: sessionStorage.token
      })
    };

    return this.http.get('http://localhost:8080/brand', httpOptions);
  }
}
