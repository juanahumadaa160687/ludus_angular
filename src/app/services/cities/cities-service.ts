import {Injectable, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Cities} from '../../models/Cities';

@Injectable({
  providedIn: 'root'
})
export class CitiesService {

  private citiesUrl = 'http://localhost:3000/cities'

  httpOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  constructor(private http: HttpClient) {}

  /*
   * @description Servicio que trae todas las regiones y ciudades del país para utilizarlas en los formularios
   * @return Un array de tipo Cities
   */
  getCities(): Observable<Cities[]> {
    return this.http.get<Cities[]>(this.citiesUrl, this.httpOptions);
  }

  /*
   * @description Servicio que trae las comunas del país según la región solicitada.
   * @params Requiere del identificador de la región (string)
   * @return Un elemento de tipo Cities
   */
  getComunasByRegion(id: number): Observable<Cities> {
    return this.http.get<Cities>(`${this.citiesUrl}/${id}`, this.httpOptions);
  }

}
