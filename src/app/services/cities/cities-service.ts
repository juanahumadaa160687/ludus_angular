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

  getCities(): Observable<Cities[]> {
    return this.http.get<Cities[]>(this.citiesUrl, this.httpOptions);
  }

  getComunasByRegion(id: number): Observable<Cities> {
    return this.http.get<Cities>(`${this.citiesUrl}/${id}`, this.httpOptions);
  }

}
