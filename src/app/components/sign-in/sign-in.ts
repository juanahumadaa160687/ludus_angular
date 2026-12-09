import { Component } from '@angular/core';
import {Router, RouterLink, RouterOutlet} from "@angular/router";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {getItem, saveSessionStorage} from '../../utils/storage';
import Swal from 'sweetalert2';
import {UsersService} from '../../services/users/users-service';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    RouterLink
  ],
  providers: [UsersService],
  selector: 'app-sign-in',
  styleUrl: './sign-in.css',
  templateUrl: './sign-in.html',
})
export class SignIn {

  signInForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private usersService: UsersService) {
    this.signInForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  /*
  * @description función que permite iniciar sesión en la página, si los datos son válidos y el usuario es cliente, será redirigido a la tienda, si es administrador, irá a su dashboard
  */
  onSubmit() {

    if (this.signInForm.valid) {
      const username = this.signInForm.get('username')?.value;
      const password = this.signInForm.get('password')?.value;

      this.usersService.getUsers().subscribe((users) => {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
          saveSessionStorage('usuario', user);
          if (user.role === 'admin') {
            Swal.fire({
              icon: 'success',
              title: 'Bienvenido Administrador',
              text: `¡Hola ${user.first_name} ${user.last_name}! Has iniciado sesión correctamente.`,
              confirmButtonText: 'Ir al Dashboard'
            }).then(() => {
              window.location.href = '/admin';
            });
          } else {
            Swal.fire({
              icon: 'success',
              title: 'Bienvenido',
              text: `¡Hola ${user.first_name} ${user.last_name}! Has iniciado sesión correctamente.`,
              confirmButtonText: 'Ir a la Tienda'
            }).then(() => {
              window.location.href = '/tienda';
            });
          }
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error de inicio de sesión',
            text: 'Usuario o contraseña incorrectos. Por favor, inténtalo de nuevo.',
            confirmButtonText: 'Aceptar'
          });
        }
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Formulario inválido',
        text: 'Por favor, completa todos los campos requeridos.',
        confirmButtonText: 'Aceptar'
      });
    }
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.signInForm.reset();
  }
}
