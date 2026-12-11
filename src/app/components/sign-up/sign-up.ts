import { Component } from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Style, Avatar } from '@dicebear/core';
import definition from '@dicebear/styles/pixelbot.json';
import {NgClass} from '@angular/common';
import {
  futureDate, hasNoLowerCase, hasNoNumber,
  hasNoUpperCase,
  minAge, minLengthMaxLength,
  noTrailingSpaces,
  passwordNotMatch, validName,
  validUsername
} from '../../utils/validators';
import {getItem, saveItem} from '../../utils/storage';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';
import Swal from 'sweetalert2';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NgClass
  ],
  providers: [UsersService],
  selector: 'app-sign-up',
  styleUrl: './sign-up.css',
  templateUrl: './sign-up.html',
})
export class SignUp {

  signUpForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private usersService: UsersService) {
    this.signUpForm = this.formBuilder.group({
      firstName: ['', {
        validators: [
          Validators.required,
          noTrailingSpaces(),
          validName()
        ],
      }],

      lastName: ['', {
        validators: [
          Validators.required,
          noTrailingSpaces(),
          validName()
        ],
      }],

      address: ['', {}],

      birthday: ['', {
        validators: [
          Validators.required,
          minAge(),
          futureDate()
        ],
      }],

      email: ['', {
        validators: [
          Validators.required,
          Validators.email
        ],
      }],
      username: ['', {
        validators: [
          Validators.required,
          validUsername()
        ]
      }],

      password: ['', {
        validators: [
          Validators.required,
          minLengthMaxLength(6, 18),
          hasNoUpperCase(),
          hasNoLowerCase(),
          hasNoNumber(),
        ],
      }],

      confirmPassword: ['', {
        validators: [
          Validators.required,
          passwordNotMatch()
        ],
      }],
    })
  }

  /*
  * @description función que permite registrar al usuario en la página, si la información es válida, lo enviará a iniciar sesión.
  */
  onSubmit() {

    let style = new Style(definition);
    let avatar = new Avatar(style, {
      "tags": [
        "animation"
      ],
      "seed": Math.random().toString(36).substring(2, 15)
    });
    let user_avatar = avatar.toDataUri()

    let id = crypto.randomUUID()

    if (this.signUpForm.valid) {

      this.usersService.getUsers().subscribe({
        next: result => {
          let emailExist = result.find((r: any) => r.email === this.signUpForm.value.email);
          let usernameExist = result.find((r: any) => r.username === this.signUpForm.value.username);

          if(!emailExist && !usernameExist){
            const newUser: Usuarios = {
              id: id,
              first_name: this.signUpForm.value.firstName,
              last_name: this.signUpForm.value.lastName,
              birthday: this.signUpForm.value.birthday,
              address: this.signUpForm.value.address,
              username: this.signUpForm.value.username,
              email: this.signUpForm.value.email,
              password: this.signUpForm.value.password,
              image: user_avatar,
              role: 'cliente',
              is_logged: false,
              created_at: new Date().toString(),
              updated_at: new Date().toString(),
              logged_at: ''
            }

            this.usersService.createUser(newUser).subscribe({
              next: () => {
                Swal.fire({
                  title: "Usuario registrado correctamente",
                  text: `Bienvenido ${newUser.first_name} ${newUser.last_name}`,
                  icon: "success",
                  theme: 'dark',
                  confirmButtonText: 'Iniciar Sesión',
                  cancelButtonText: 'Cancelar',
                }).then((result) => {
                  if (result.isConfirmed) {
                    window.location.href = '/sign-in';
                  }else{
                    window.location.href = '/home';
                  }
                })
              },
              error: (error) => {
                console.log(error);
                Swal.fire({
                  title: "Algo salió mal...",
                  text: "Error en el registro de usuario, por favor inténtalo más tarde.",
                  icon: "error",
                  theme: 'dark',
                  timer: 3000,
                }).then(() => {
                  window.location.href = '/home';
                })
              }
            })
          }else if (emailExist) {
            Swal.fire({
              title: "Algo anda mal...",
              text: "El email ingresado ya existe.",
              icon: "error",
              theme: 'dark',
              timer: 3000,
            })
          } else if (usernameExist) {
            Swal.fire({
              title: "Algo anda mal...",
              text: "El nombre de usuario ingresado ya existe.",
              icon: "error",
              theme: 'dark',
              timer: 3000,
            })
          }
        }
      })
    }
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.signUpForm.reset()
  }

}
