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

  getSales(): Observable<Sales[]> {
    return this.http.get<Sales[]>(`${this.salesUrl}`, this.httpOptions);
  }

  getSalesPerMonthYear(month: number, year: number): Observable<Sales[]> {
    return this.http.get<Sales[]>(`${this.salesUrl}?month=${month}&year=${year}`, this.httpOptions);
  }

  getSalesByYear(year: number): Observable<Sales[]> {
    return this.http.get<Sales[]>(`${this.salesUrl}?year=${year}`, this.httpOptions);
  }

  createSale(sale: Sales): Observable<any> {
    return this.http.post<Sales>(`${this.salesUrl}`, {sale}, this.httpOptions);
  }

}
