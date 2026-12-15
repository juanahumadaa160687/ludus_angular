import {Component, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink, RouterOutlet} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  hasNoLowerCase,
  hasNoNumber,
  hasNoUpperCase,
  minLengthMaxLength,
  passwordNotMatch
} from '../../utils/validators';
import Swal from 'sweetalert2';
import {NgClass} from '@angular/common';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NgClass,
    RouterLink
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

  constructor(private formBuilder: FormBuilder, activatedRoute: ActivatedRoute, private usersService: UsersService, private router: Router) {
    this.user = activatedRoute.snapshot.params['user'] || '';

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
  * @description función que recibe el nuevo password, si es válido, modifica el password del usuario y lo lleva a iniciar sesión nuevamente
  */
  onSubmit() {

    if (this.passwordResetForm.valid) {

      this.usersService.resetPassword(this.user, this.passwordResetForm.controls['password'].value, new Date()).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Contraseña actualizada',
            text: 'Tu contraseña ha sido actualizada exitosamente.',
            confirmButtonText: 'Aceptar',
            background: '#252527',
            color: '#f2f1ee',
            confirmButtonColor: "#ff8a1c",
            allowOutsideClick: false,
            allowEscapeKey: false,
            showClass: { popup: `
                        animate__animated
                        animate__fadeInUp
                        animate__faster
                      ` },
            hideClass: { popup: `
                        animate__animated
                        animate__fadeOutDown
                        animate__faster
                      ` }
          }).then((result) => {
            if (result.isConfirmed) {
              if(this.logged_user()[0]){
                this.usersService.updateUserStatus(this.logged_user()[0].id, false, new Date()).subscribe({
                  next: () => {
                    this.router.navigate(['/sign-in']).then(() => {
                      window.location.reload()
                    });
                  }
                })
              }else {
                this.router.navigate(['/sign-in']).then(() => {
                  window.location.reload()
                });
              }
            }
          })
        },
        error: err => {
          console.log(err);
          Swal.fire({
            icon: 'error',
            toast: true,
            text: 'No se pudo actualizar la contraseña. Por favor, intenta nuevamente.',
            showConfirmButton: false,
            position: "top-end",
            timer: 4000,
            background: '#f2f1ee',
            color: '#4b4b4c',
            timerProgressBar: true,
            showClass: { popup: `
                        animate__animated
                        animate__fadeInUp
                        animate__faster
                      ` },
            hideClass: { popup: `
                        animate__animated
                        animate__fadeOutDown
                        animate__faster
                      ` }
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
