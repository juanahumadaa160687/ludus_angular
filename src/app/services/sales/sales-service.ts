import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Sales} from '../../models/Sales';

@Injectable()
export class SalesService {

  private salesUrl = 'http://localhost:3000/sales';

  httpOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  constructor(private http: HttpClient) {}

  /*
   * @description Servicio que trae todas las ventas registradas.
   * @return Regresa un arreglo de tipo Sales
   */
  getSales(): Observable<Sales[]> {
    return this.http.get<Sales[]>(`${this.salesUrl}`, this.httpOptions);
  }

  /*
   * @description Servicio que trae todas las ventas de un mes y año específico.
   * @params Requiere de un mes y año (number)
   * @return Regresa un arreglo de tipo Sales
   */
  getSalesPerMonthYear(month: number, year: number): Observable<Sales[]> {
    return this.http.get<Sales[]>(`${this.salesUrl}?month=${month}&year=${year}`, this.httpOptions);
  }

  /*
   * @description Servicio que trae todas las ventas de un año específico.
   * @params Requiere de un año (number)
   * @return Regresa un arreglo de tipo Sales
   */
  getSalesByYear(year: number): Observable<Sales[]> {
    return this.http.get<Sales[]>(`${this.salesUrl}?year=${year}`, this.httpOptions);
  }

  /*
   * @description Servicio que permite crear una venta.
   * @params Requiere de un elemento Sales
   */
  createSale(sale: Sales): Observable<any> {
    return this.http.post(`${this.salesUrl}`, sale, this.httpOptions);
  }

}
