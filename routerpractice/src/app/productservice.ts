import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Productservice {
  url:string="https://fakestoreapi.com/products"
  constructor(private httpClient:HttpClient){

  }
  getAllProducts():Observable<any>{
    return this.httpClient.get(`${this.url}`)
  }
  getProductById(id:number):Observable<any>{
    return this.httpClient.get(`${this.url}/${id}`)
  }
  
}
