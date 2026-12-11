import {Component, OnInit, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from "@angular/router";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import Swal from 'sweetalert2';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    RouterLink,
  ],
  providers: [UsersService],
  selector: 'app-sign-in',
  styleUrl: './sign-in.css',
  templateUrl: './sign-in.html',
})
export class SignIn implements OnInit {

  signInForm!: FormGroup;

  usuario = signal<Usuarios[]>([]);

  constructor(private formBuilder: FormBuilder, private usersService: UsersService) {
    this.signInForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  ngOnInit() {

  }

  /*
  * @description función que permite iniciar sesión en la página, si los datos son válidos y el usuario es cliente, será redirigido a la tienda, si es administrador, irá a su dashboard
  */
  onSubmit() {

    if (this.signInForm.valid) {
      const username = this.signInForm.controls['username'].value;
      const password = this.signInForm.controls['password'].value;

      this.usersService.getUserByUsername(username).subscribe({
        next: res => {
          this.usuario.set(res)

          if (this.usuario()[0].username === username && this.usuario()[0].password === password) {
            this.usersService.updateUserStatus(this.usuario()[0].id, true, new Date().toString()).subscribe({
              next: () => {

                if(this.usuario()[0].role === 'administrador'){
                  Swal.fire({
                    icon: 'success',
                    title: 'Éxito',
                    text: `Bienvenido ${this.usuario()[0].first_name} ${this.usuario()[0].last_name}`,
                    confirmButtonText: 'Aceptar',
                    theme: 'dark'
                  }).then((result) => {
                    if (result.isConfirmed) {
                      window.location.href = '/admin';
                    }
                  })
                }else if (this.usuario()[0].role === 'cliente'){
                  Swal.fire({
                    icon: 'success',
                    title: 'Éxito',
                    text: `Bienvenido ${this.usuario()[0].first_name} ${this.usuario()[0].last_name}`,
                    confirmButtonText: 'Aceptar',
                    cancelButtonColor: 'primary',
                    theme: 'dark'
                  }).then((result) => {
                    if (result.isConfirmed) {
                      window.location.href = '/tienda';
                    }
                  })
                }
              }
            })
          }else {
            Swal.fire({
              icon: 'error',
              title: 'Error de inicio de sesión',
              text: 'Usuario o contraseña incorrectos. Por favor, inténtalo de nuevo.',
              confirmButtonText: 'Aceptar'
            });
          }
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
