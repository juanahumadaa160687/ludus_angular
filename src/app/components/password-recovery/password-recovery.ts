import {Component, signal} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import Swal from 'sweetalert2';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule
  ],
  providers: [UsersService],
  selector: 'app-password-recovery',
  styleUrl: './password-recovery.css',
  templateUrl: './password-recovery.html',
})
export class PasswordRecovery {

  readonly usuario = signal<Usuarios[]>([])

  passwordRecoveryForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private router: Router, private usersService: UsersService) {
    this.passwordRecoveryForm = this.formBuilder.group({
      email: ['', { validators: [Validators.required, Validators.email] }]
    });
  }

  /*
  * @description función que recibe el email ingresado, si es valido, busca al usuario que corresponde con el email y pasa al cambio de password, enviando en la url el identificador del usuario
  */
  onSubmit(){

    if (this.passwordRecoveryForm.valid) {
      this.usersService.getUserByEmail(this.passwordRecoveryForm.value.email).subscribe({
        next: result => {
          this.usuario.set(result)

          if(this.usuario()){
            Swal.fire({
              title: 'Correo de recuperación enviado',
              text: `Se ha enviado un correo de recuperación a ${this.usuario()[0].email}`,
              icon: 'success',
              background: '#252527',
              color: '#f2f1ee',
              confirmButtonColor: "#ff8a1c",
              showConfirmButton: true,
              confirmButtonText: 'Continuar',
              allowEscapeKey: false,
              allowOutsideClick: false,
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
                this.router.navigate(['/reset-password/', this.usuario()[0].id]);
              }
            });
          }else {
            Swal.fire({
              toast: true,
              text: 'No se encontró un usuario con ese correo electrónico. Revisa el correo e intenta nuevamente',
              icon: 'error',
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
            }).then(() => {
              this.clearForm();
            });
          }
        }
      })
    }
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.passwordRecoveryForm.reset();
  }
}
