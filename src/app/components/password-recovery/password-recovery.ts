import {Component, signal} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import Swal from 'sweetalert2';
import {getItem} from '../../utils/storage';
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
              theme: 'dark',
              showConfirmButton: true,
              confirmButtonText: 'Continuar',
              cancelButtonColor: 'primary'
            }).then((result) => {
              if (result.isConfirmed) {
                this.router.navigate(['/reset-password/', this.usuario()[0].id]);
              }
            });
          }else {
            Swal.fire({
              title: 'Usuario no encontrado',
              text: 'No se encontró un usuario con ese correo electrónico. Revisa el correo e intenta nuevamente',
              icon: 'error',
              theme: 'dark'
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
