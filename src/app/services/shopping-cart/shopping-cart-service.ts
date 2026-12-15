import {Injectable, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ShoppingCart} from '../../models/ShoppingCart';
import {Producto} from '../../models/Productos';

@Injectable()
export class ShoppingCartService {

  private shoppingCartUrl = 'http://127.0.0.1:3000/cart';

  httpOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  constructor(private http: HttpClient) {}

  /*
   * @description Servicio que trae todos los carritos disponibles.
   * @return Regresa un arreglo de tipo ShoppingCart
   */
  getCart(): Observable<ShoppingCart[]> {
    return this.http.get<ShoppingCart[]>(`${this.shoppingCartUrl}`, this.httpOptions);
  }

  /*
   * @description Servicio que crea un carrito de compras.
   * @params Requiere de un elemento ShoppingCart
   */
  createCart(cart: ShoppingCart): Observable<any> {
    return this.http.post(`${this.shoppingCartUrl}`, cart, this.httpOptions);
  }

  /*
   * @description Servicio que actualiza un carrito de compras.
   * @params Requiere del identificador del usuario (string), los items que tiene ({}) y la fecha de actualización (Date)
   */
  updateCart(id: string, items: {producto: Producto, quantity: number}[], updated_at: Date): Observable<any> {
    return this.http.patch(`${this.shoppingCartUrl}/${id}`, {items, updated_at}, this.httpOptions);
  }

  /*
   * @description Servicio que elimina un carrito de compras.
   * @params Requiere del identificador del usuario (string)
   */
  deleteCart(id: string): Observable<any> {
    return this.http.delete(`${this.shoppingCartUrl}/${id}`, this.httpOptions);
  }
}
