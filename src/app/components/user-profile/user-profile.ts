import {Component, OnInit, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {clearSessionStorage, getItem, getSessionStorage, saveItem, saveSessionStorage} from '../../utils/storage';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgClass} from '@angular/common';
import {futureDate, minAge, noTrailingSpaces, validName, validUsername} from '../../utils/validators';
import {UsersService} from '../../services/users/users-service';
import Swal from 'sweetalert2';
import {Usuarios} from '../../models/Usuarios';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NgClass,
    RouterLink
  ],
  providers: [UsersService],
  selector: 'app-user-profile',
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile implements OnInit {

  usuario = signal<Usuarios[]>([]);

  /*
  * @description formulario que recoge la información editable del usuario
  */
  editUserForm!: FormGroup;

  constructor(private usersService: UsersService, private formBuilder: FormBuilder) {
    this.editUserForm = this.formBuilder.group({
      firstName: [this.usuario()[0].first_name, Validators.required, validName, noTrailingSpaces],
      lastName: [this.usuario()[0].last_name, Validators.required, validName, noTrailingSpaces],
      birthday: [this.usuario()[0].birthday, Validators.required, minAge, futureDate],
      address: [this.usuario()[0].address],
      username: [this.usuario()[0].username, Validators.required, validUsername],
      email: [this.usuario()[0].email, Validators.required, Validators.email],
    })
  }

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: user => {
        this.usuario.set(user)
      }
    })
  }

  /*
  * @description función que recibe los datos modificados y si estos son validos, actualiza la página
  */
  onSubmit() {
    if (this.editUserForm.valid) {

      const nombre = this.editUserForm.controls['firstName'].value || this.usuario()[0].first_name;
      const apellido = this.editUserForm.controls['lastName'].value || this.usuario()[0].last_name;
      const email = this.editUserForm.controls['email'].value || this.usuario()[0].email;
      const username = this.editUserForm.controls['username'].value || this.usuario()[0].username;
      const birthday = this.editUserForm.controls['birthday'].value || this.usuario()[0].birthday;
      const direccion = this.editUserForm.controls['address'].value || this.usuario()[0].address;
      const updated_at = new Date();

      this.usersService.editUser(this.usuario()[0].id, nombre, apellido, email, username, birthday, direccion, updated_at).subscribe({
        next: ()=> {
          Swal.fire({
            title: "Éxito.",
            text: "El perfil de usuario ha sido actualizado",
            icon: "success",
            theme: "dark",
            timer: 3000,
          }).then(() => {
            window.location.reload();
          })
        },
        error: err => {
          console.log(err);
          Swal.fire({
            title: "Algo salió mal...",
            text: "No se pudo actualizar la información de usuario, por favor inténtalo más tarde.",
            icon: "error",
            theme: "dark",
            timer: 3000,
          }).then(() => {
            window.location.reload();
          })
        }
      })
    }
  }

  /*
  * @description función que da de baja al usuario
  */
  deleteClient(){
    Swal.fire({
      title:"¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "question",
      theme: "dark",
      confirmButtonColor: "danger",
      confirmButtonText: "Sí, eliminar",
      cancelButtonColor: "primary",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        this.usersService.deleteUser(this.usuario()[0].id).subscribe({
          next: () => {
            clearSessionStorage()
          },
          complete: () => {
            window.location.href="/home";
          }
        })
      }
    })
  }
}
