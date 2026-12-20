import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Producto} from '../../models/Productos';

@Injectable(
  {
    providedIn: 'root'
  }
)
export class ProductsService {

  private productsUrl = 'http://127.0.0.1:3000/products';

  httpOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  constructor(private httpClient: HttpClient) {}

  /*
   *@description Servicio que permite obtener todos los productos.
   *@return Regresa un array de tipo Producto
   */
  getProducts(): Observable<Producto[]> {
    return this.httpClient.get<Producto[]>(this.productsUrl, this.httpOptions);
  }

  /*
   *@description Servicio que permite obtener un producto en particular.
   *@params Necesita del identificador del producto (string)
   *@return Regresa un elemento de tipo Producto
   */
  getProduct(id: string): Observable<Producto> {
    return this.httpClient.get<Producto>(`${this.productsUrl}/${id}`, this.httpOptions);
  }

  /*
   *@description Servicio que permite obtener los productos en oferta
   *@return Regresa un array de tipo Producto
   */
  getOnSaleProducts(): Observable<Producto[]> {
    return this.httpClient.get<Producto[]>(`${this.productsUrl}?sale=true`, this.httpOptions);
  }

  /*
   *@description Servicio que permite obtener los productos de una categoria en particular
   *@params Necesita de la categoria a consultar (string)
   *@return Regresa un array de tipo Producto
   */
  getProductsByCategory(category: string): Observable<Producto[]> {
    return this.httpClient.get<Producto[]>(`${this.productsUrl}?category=${category}`, this.httpOptions);
  }

  /*
   *@description Servicio que permite crear un producto
   *@params Un elemento de tipo Producto
   */
  createProduct(product: Producto): Observable<any> {
    return this.httpClient.post(this.productsUrl, product, this.httpOptions);
  }

  /*
   *@description Servicio que permite actualizar el stock de un producto
   *@params el identificador del producto (string) y el nuevo stock (number)
   */
  updateStock(id: string, stock: number): Observable<any> {
    return this.httpClient.patch(`${this.productsUrl}/${id}`, {stock}, this.httpOptions);
  }
}
