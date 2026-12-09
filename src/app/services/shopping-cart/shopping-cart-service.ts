import {Injectable, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ShoppingCart} from '../../models/ShoppingCart';
import {Producto} from '../../models/Productos';

@Injectable()
export class ShoppingCartService {

  private productsUrl = 'http://127.0.0.1:3000/cart';

  httpOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  constructor(private http: HttpClient) {}

  getCart(id: string): Observable<ShoppingCart> {
    return this.http.get<ShoppingCart>(`${this.productsUrl}`, this.httpOptions);
  }

  createCart(cart: ShoppingCart): Observable<ShoppingCart> {
    return this.http.post<ShoppingCart>(`${this.productsUrl}`, {cart}, this.httpOptions);
  }

  updateCart(items: {producto: Producto, quantity: number}[], updated_at: string): Observable<ShoppingCart> {
    return this.http.patch<ShoppingCart>(`${this.productsUrl}`, {items, updated_at}, this.httpOptions);
  }

  deleteCart(id: string): Observable<ShoppingCart> {
    return this.http.delete<ShoppingCart>(`${this.productsUrl}`, this.httpOptions);
  }
}
