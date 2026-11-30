import { Component } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {clearSessionStorage, getItem, getSessionStorage, saveItem, saveSessionStorage} from '../../utils/storage';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgClass} from '@angular/common';
import {futureDate, minAge, noTrailingSpaces, validName, validUsername} from '../../utils/validators';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NgClass,
    RouterLink
  ],
  selector: 'app-user-profile',
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile {

  usuario = getSessionStorage('usuario') || {};

  editUserForm = new FormGroup({
    firstName: new FormControl(this.usuario.first_name, [validName, noTrailingSpaces]),
    lastName: new FormControl(this.usuario.last_name, [validName, noTrailingSpaces]),
    email: new FormControl(this.usuario.email, [Validators.email]),
    username: new FormControl(this.usuario.username, [validUsername]),
    birthday: new FormControl(this.usuario.birthday, [futureDate, minAge]),
    address: new FormControl(this.usuario.address),
  })

  nombre = '';
  apellido = '';
  correo = '';
  nombreUsuario = '';
  fechaNacimiento = '';
  direccion = '';


  constructor(private router: RouterOutlet) {}

  ngOnInit() {
    this.editUserForm.valueChanges.subscribe(change => {
      this.nombre = change.firstName;
      this.apellido = change.lastName;
      this.correo = change.email;
      this.nombreUsuario = change.username;
      this.fechaNacimiento = change.birthday;
      this.direccion = change.birthday;
      console.log(this.apellido)
    })
  }

  onSubmit() {
    if (this.editUserForm.valid) {
      let usuarios = getItem('usuarios')

      let index = usuarios.findIndex((user: any) => user.guid === this.usuario.guid);

      usuarios[index].first_name = this.nombre;
      usuarios[index].last_name = this.apellido;
      usuarios[index].email = this.correo;
      usuarios[index].username = this.nombreUsuario;
      usuarios[index].birthday = this.fechaNacimiento;
      usuarios[index].address = this.direccion;

      saveItem('usuarios', usuarios)

      saveSessionStorage('usuario', usuarios[index])

      window.location.reload();

    }
  }

  deleteClient(){
    let users = getItem('usuarios')

    let index = users.findIndex((user: any) => user.guid === this.usuario.guid);

    users.splice(index, 1);

    saveItem('usuarios', users)

    clearSessionStorage()

    window.location.href='/home'
  }
}
