
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  url = environment.apiBaseUrl + '/api/store';
  constructor(private http: HttpClient) { }

  getProducts(categoryId: number, brandId: number): Observable<any> {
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

    return this.http.post<any>(this.url + '/filter', body, httpOptions);
  }


  getSearchedProducts(text: string, category = '', brand = '', pageNumber: number): Observable<any> {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };
    const body = {
      query: text,
      category,
      brand,
      pageSize: 9,
      pageNumber

    };
    return this.http.post<any>(this.url + '/search', body, httpOptions);

  }



  getCategories(): Observable<any[]> {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    // console.log(sessionStorage['token'])
    return this.http.get<any[]>(this.url + '/category', httpOptions);
  }

  getBrands(): Observable<any[]> {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + (sessionStorage.getItem('token') || '')
      })
    };

    return this.http.get<any[]>(this.url + '/brand', httpOptions);
  }
}
