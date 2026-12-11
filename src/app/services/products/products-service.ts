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

  getProducts(): Observable<Producto[]> {
    return this.httpClient.get<Producto[]>(this.productsUrl, this.httpOptions);
  }

  getProduct(id: string): Observable<Producto> {
    return this.httpClient.get<Producto>(`${this.productsUrl}/${id}`, this.httpOptions);
  }

  getOnSaleProducts(): Observable<Producto[]> {
    return this.httpClient.get<Producto[]>(`${this.productsUrl}?sale=true`, this.httpOptions);
  }

  getProductsByCategory(category: string): Observable<Producto[]> {
    return this.httpClient.get<Producto[]>(`${this.productsUrl}?category=${category}`, this.httpOptions);
  }

  createProduct(product: Producto): Observable<Producto> {
    return this.httpClient.post<Producto>(this.productsUrl, product, this.httpOptions);
  }

  editProduct(product: Producto): Observable<Producto> {
    return this.httpClient.put<Producto>(`${this.productsUrl}/${product.id}`, product, this.httpOptions);
  }

  updateProductOnSale(id: string, sale: boolean, discount: number): Observable<any> {
    return this.httpClient.patch<Producto>(`${this.productsUrl}/${id}`, {sale, discount}, this.httpOptions);
  }

  updateStock(id: string, stock: number): Observable<Producto> {
    return this.httpClient.patch<Producto>(`${this.productsUrl}/${id}`, {stock}, this.httpOptions);
  }

  deleteProduct(id: string): Observable<unknown> {
    return this.httpClient.delete(`${this.productsUrl}/${id}`, this.httpOptions);
  }
}
