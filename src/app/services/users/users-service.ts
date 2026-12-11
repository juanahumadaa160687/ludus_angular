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

  getUserByEmail(email: string): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(`${this.usersUrl}?email=${email}`, this.httpOptions);
  }

  getUserByUsername(username: string): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(`${this.usersUrl}?username=${username}`, this.httpOptions);
  }

  getLoggedUser(): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(`${this.usersUrl}?is_logged=true`, this.httpOptions);
  }

  createUser(user: Usuarios): Observable<any> {
    return this.httpClient.post(this.usersUrl, user, this.httpOptions);
  }

  editUser(id: string, nombre: string, apellido: string, birthday: string, direccion: string, email: string, username: string, updated_at: string): Observable<any> {
    return this.httpClient.patch(`${this.usersUrl}/${id}`, {nombre, apellido, birthday, direccion, email, username, updated_at}, this.httpOptions);
  }

  updateUserStatus(id: string, is_logged: boolean, logged_at: string): Observable<any> {
    return this.httpClient.patch(`${this.usersUrl}/${id}`, {is_logged, logged_at}, this.httpOptions);
  }

  resetPassword(id: string, password: string, updated_at: string): Observable<any> {
    return this.httpClient.patch(`${this.usersUrl}/${id}`, {password, updated_at}, this.httpOptions);
  }

  deleteUser(id: string): Observable<any> {
    return this.httpClient.delete(`${this.usersUrl}/${id}`, this.httpOptions);
  }

}
