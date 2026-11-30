import { Component } from '@angular/core';
import {Router, RouterLink, RouterOutlet} from "@angular/router";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {getItem, saveSessionStorage} from '../../utils/storage';
import Swal from 'sweetalert2';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    RouterLink
  ],
  selector: 'app-sign-in',
  styleUrl: './sign-in.css',
  templateUrl: './sign-in.html',
})
export class SignIn {

  signInForm!: FormGroup;

  constructor(private routerOutlet: RouterOutlet, private formBuilder: FormBuilder, private router: Router) {
    this.signInForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  /*
  * @description función que permite iniciar sesión en la página, si los datos son válidos y el usuario es cliente, será redirigido a la tienda, si es administrador, irá a su dashboard
  */
  onSubmit() {

    let usuarios = getItem('usuarios') || [];

    let usuario: any = usuarios.find((user: any) => user.username === this.signInForm.value.username);

    if (this.signInForm.valid) {

      if (usuario && usuario.password === this.signInForm.value.password) {
        saveSessionStorage('usuario', usuario)
        if (usuario.role === 'administrador') {

          window.location.href = '/admin';
        } else {
          window.location.href = '/tienda';
        }
      } else{
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Usuario o contraseña incorrectos',
          confirmButtonText: 'Aceptar',
          theme: 'dark'
        })
      }
    }
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.signInForm.reset();
  }
}
