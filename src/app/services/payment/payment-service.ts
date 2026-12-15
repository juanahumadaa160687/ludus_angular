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

  /*
   *@description Servicio que trae todos los pagos realizados por un usuario.
   * @params Necesita del identificador del usuario (string)
   * @return Regresa un array de tipo Pagos
   */
  getPaymentsByUser(id: string): Observable<Pagos[]> {
    return this.httpClient.get<Pagos[]>(`${this.paymentsUrl}?usuario=${id}`, this.httpOptions);
  }
  /*
   *@description Servicio que permite crear un pago.
   *@params necesita de un elemento Pagos.
   */
  createPayment(payment: Pagos): Observable<any> {
    return this.httpClient.post( `${this.paymentsUrl}`, payment, this.httpOptions);
  }

}
