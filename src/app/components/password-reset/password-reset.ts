import {Component, signal} from '@angular/core';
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
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NgClass
  ],
  providers: [UsersService],
  selector: 'app-password-reset',
  styleUrl: '../password-recovery/password-recovery.css',
  templateUrl: './password-reset.html',
})
export class PasswordReset {

  passwordResetForm!: FormGroup;

  logged_user = signal<Usuarios[]>([])

  user: string;

  constructor(private formBuilder: FormBuilder, activatedRoute: ActivatedRoute, private usersService: UsersService) {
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

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: user => {
        this.logged_user.set(user || [])
      }
    })
  }

  /*
  * @description función que recibe el nuevo password, si es valido, modifica el password del usuario y lo lleva a iniciar sesión nuevamente
  */
  onSubmit() {

    if (this.passwordResetForm.valid) {

      this.usersService.resetPassword(this.user, this.passwordResetForm.controls['password'].value, new Date().toString()).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Contraseña actualizada',
            text: 'Tu contraseña ha sido actualizada exitosamente.',
            confirmButtonText: 'Aceptar',
            confirmButtonColor: 'primary',
            theme: 'dark'
          }).then((result) => {
            if (result.isConfirmed) {
              if(this.logged_user()[0]){
                this.usersService.updateUserStatus(this.logged_user()[0].id, false, new Date().toString()).subscribe({
                  next: () => {
                    window.location.href = '/sign-in';
                  }
                })
              }else {
                window.location.href = '/sign-in';
              }
            }
          })
        },
        error: err => {
          console.log(err);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo actualizar la contraseña. Por favor, intenta nuevamente.',
            timer: 3000,
            theme: 'dark'
          });
        }
      })
    }
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.passwordResetForm.reset();
  }
}
