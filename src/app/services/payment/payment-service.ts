import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Pagos} from '../../models/Pagos';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private paymentsUrl = 'http://localhost:3000/payments';

  httpOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  constructor(private httpClient: HttpClient) {}

  getPayments(): Observable<Pagos[]> {
    return this.httpClient.get<Pagos[]>(this.paymentsUrl, this.httpOptions);
  }

  getPaymentsByUser(id: string): Observable<Pagos[]> {
    return this.httpClient.get<Pagos[]>(`${this.paymentsUrl}?usuario=${id}`, this.httpOptions);
  }

  updateUserPaymentState(id: string, estado:string): Observable<any> {
    return this.httpClient.patch(`${this.paymentsUrl}/${id}`, {estado}, this.httpOptions);
  }

  getPayment(id: string): Observable<Pagos> {
    return this.httpClient.get<Pagos>(`${this.paymentsUrl}/${id}`, this.httpOptions);
  }

  createPayment(payment: Pagos): Observable<any> {
    return this.httpClient.post<Pagos>( `${this.paymentsUrl}`, payment, this.httpOptions);
  }

}
