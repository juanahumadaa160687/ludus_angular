import { Component } from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import Swal from 'sweetalert2';
import {getItem} from '../../utils/storage';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule
  ],
  selector: 'app-password-recovery',
  styleUrl: './password-recovery.css',
  templateUrl: './password-recovery.html',
})
export class PasswordRecovery {

  passwordRecoveryForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private router: Router) {
    this.passwordRecoveryForm = this.formBuilder.group({
      email: ['', { validators: [Validators.required, Validators.email] }]
    });
  }

  /*
  * @description función que recibe el email ingresado, si es valido, busca al usuario que corresponde con el email y pasa al cambio de password, enviando en la url el identificador del usuario
  */
  onSubmit() {
    if (this.passwordRecoveryForm.valid) {
      let usuarios = getItem('usuarios') || [];
      let usuario: any = usuarios.find((user: any) => user.email === this.passwordRecoveryForm.value.email) || {};

      if (usuario) {

        Swal.fire({
          title: 'Correo de recuperación enviado',
          text: `Se ha enviado un correo de recuperación a ${usuario.email}`,
          icon: 'success',
          theme: 'dark',
          showConfirmButton: true,
          confirmButtonText: 'Continuar',
        }).then((result) => {
          if (result.isConfirmed) {
            this.router.navigate(['/reset-password/', usuario.guid]);
          }
        });

      } else {
        Swal.fire({
          title: 'Usuario no encontrado',
          text: 'No se encontró un usuario con ese correo electrónico.',
          icon: 'error',
          theme: 'dark'
        }).then(() => {
          this.clearForm();
        });
      }
    }
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.passwordRecoveryForm.reset();
  }
}
