import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private apiUrl = 'https://akokitsa.utcv-tievnd.com/public/api/productos';

  constructor(private http: HttpClient) { }
  getProductos(){
    return this.http.get(`${this.apiUrl}`);
  }
}
