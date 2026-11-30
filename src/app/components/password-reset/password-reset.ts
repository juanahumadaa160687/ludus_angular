import { Component } from '@angular/core';
import {ActivatedRoute, Router, RouterOutlet} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  hasNoLowerCase,
  hasNoNumber,
  hasNoUpperCase,
  minLengthMaxLength,
  passwordNotMatch
} from '../../utils/validators';
import {getItem, saveItem} from '../../utils/storage';
import Swal from 'sweetalert2';
import {NgClass} from '@angular/common';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NgClass
  ],
  selector: 'app-password-reset',
  styleUrl: '../password-recovery/password-recovery.css',
  templateUrl: './password-reset.html',
})
export class PasswordReset {

  passwordResetForm!: FormGroup;

  user: string;

  constructor(private router: Router, private formBuilder: FormBuilder, activatedRoute: ActivatedRoute) {
    this.user = activatedRoute.snapshot.params['user'];

    this.passwordResetForm = this.formBuilder.group({
      password: [
        '',
        {
          validators: [
            Validators.required,
            hasNoUpperCase(),
            hasNoLowerCase(),
            hasNoNumber(),
            minLengthMaxLength(6, 18)
          ]
        }
      ],
      confirmPassword: [
        '',
        {
          validators: [
            Validators.required,
            passwordNotMatch()
          ]
        }
      ]
    });
  }

  /*
  * @description función que recibe el nuevo password, si es valido, modifica el password del usuario y lo lleva a iniciar sesión nuevamente
  */
  onSubmit() {

    if (this.passwordResetForm.valid) {
      let usuarios = getItem('usuarios') || [];

      let index = usuarios.findIndex((u: any) => u.guid === this.user);

      if (index !== -1) {
        usuarios[index].password = this.passwordResetForm.value.password;
        saveItem('usuarios', usuarios);

        Swal.fire({
          icon: 'success',
          title: 'Contraseña actualizada',
          text: 'Tu contraseña ha sido actualizada exitosamente.',
          confirmButtonText: 'Aceptar',
          theme: 'dark'
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = '/sign-in';
          }
        })

      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo actualizar la contraseña. Por favor, intenta nuevamente.',
          confirmButtonText: 'Aceptar',
          theme: 'dark'
        });
      }
    }
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.passwordResetForm.reset();
  }
}
