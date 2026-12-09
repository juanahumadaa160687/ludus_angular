import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Usuarios} from '../../models/Usuarios';

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  private usersUrl = 'http://localhost:3000/users';

  httpOptions = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  constructor(private httpClient: HttpClient) {}

  getUsers(): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(this.usersUrl, this.httpOptions);
  }

  getUser(id: string): Observable<Usuarios> {
    return this.httpClient.get<Usuarios>(`${this.usersUrl}/${id}`, this.httpOptions);
  }

  createUser(user: Usuarios): Observable<any> {
    return this.httpClient.post(this.usersUrl, user, this.httpOptions);
  }

  editUser(user: any): Observable<any> {
    return this.httpClient.put(`${this.usersUrl}/${user.id}`, user, this.httpOptions);
  }

  deleteUser(id: string): Observable<any> {
    return this.httpClient.delete(`${this.usersUrl}/${id}`, this.httpOptions);
  }

}
