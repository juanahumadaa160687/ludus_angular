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

  /*
   * @description Servicio que trae todos los usuarios.
   * @return Regresa un arreglo de tipo Usuarios.
   */
  getUsers(): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(this.usersUrl, this.httpOptions);
  }

  /*
   * @description Servicio que trae un usuario según su email.
   * @params Requiere de un email (string)
   * @return Regresa un arreglo de tipo Usuarios
   */
  getUserByEmail(email: string): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(`${this.usersUrl}?email=${email}`, this.httpOptions);
  }

  /*
   * @description Servicio que trae un usuario según su username.
   * @params Requiere de un username (string)
   * @return Regresa un arreglo de tipo Usuarios
   */
  getUserByUsername(username: string): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(`${this.usersUrl}?username=${username}`, this.httpOptions);
  }

  /*
   * @description Servicio que trae al usuario que ha iniciado sesión.
   * @return Regresa un arreglo de tipo Usuarios
   */
  getLoggedUser(): Observable<Usuarios[]> {
    return this.httpClient.get<Usuarios[]>(`${this.usersUrl}?is_logged=true`, this.httpOptions);
  }

  /*
   * @description Servicio que crea un usuario.
   * @params Requiere de un elemento de tipo Usuarios
   */
  createUser(user: Usuarios): Observable<any> {
    return this.httpClient.post(this.usersUrl, user, this.httpOptions);
  }

  /*
   * @description Servicio que actualiza un usuario.
   * @params Requiere de un elemento de tipo Usuarios
   */
  editUser(id: string, nombre: string, apellido: string, birthday: string, direccion: string, email: string, username: string, updated_at: Date): Observable<any> {
    return this.httpClient.patch(`${this.usersUrl}/${id}`, {nombre, apellido, birthday, direccion, email, username, updated_at}, this.httpOptions);
  }

  /*
   * @description Servicio que actualiza el estado un usuario (si inició sesión o no).
   * @params Requiere del identificador del usuario (string), un boolean (true si está conectado) y una fecha (Date)
   */
  updateUserStatus(id: string, is_logged: boolean, logged_at: Date): Observable<any> {
    return this.httpClient.patch(`${this.usersUrl}/${id}`, {is_logged, logged_at}, this.httpOptions);
  }

  /*
   * @description Servicio que permite cambiar el password de un usuario.
   * @params Requiere del identificador del usuario (string), un password (string) y una fecha (Date)
   */
  resetPassword(id: string, password: string, updated_at: Date): Observable<any> {
    return this.httpClient.patch(`${this.usersUrl}/${id}`, {password, updated_at}, this.httpOptions);
  }

  /*
   * @description Servicio que permite eliminar un usuario.
   * @params Requiere del identificador del usuario (string).
   */
  deleteUser(id: string): Observable<any> {
    return this.httpClient.delete(`${this.usersUrl}/${id}`, this.httpOptions);
  }

}
