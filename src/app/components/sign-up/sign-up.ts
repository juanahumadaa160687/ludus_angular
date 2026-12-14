import {Component, OnInit} from '@angular/core';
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
export class SignUp implements OnInit {

  signUpForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private usersService: UsersService, private router: Router) {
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

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: success => {
        if (success[0]) {
          Swal.fire({
            icon: 'error',
            text: 'Ya has iniciado sesión, serás redirigido al Home.',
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
            this.router.navigate(['/home']).then(() => {
              window.location.reload();
            });
          })
        }
      }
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
              created_at: new Date(),
              updated_at: new Date(),
              logged_at: new Date()
            }

            this.usersService.createUser(newUser).subscribe({
              next: () => {
                Swal.fire({
                  title: "Usuario registrado correctamente",
                  text: `Bienvenido ${newUser.first_name} ${newUser.last_name}`,
                  icon: "success",
                  confirmButtonText: 'Iniciar Sesión',
                  background: '#252527',
                  color: '#f2f1ee',
                  confirmButtonColor: "#ff8a1c",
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
                        ` },
                }).then((result) => {
                  if (result.isConfirmed) {
                    this.router.navigate(['/sign-in']).then(() => {
                      window.location.reload();
                    });
                  }
                })
              },
              error: (error) => {
                console.log(error);
                Swal.fire({
                  toast: true,
                  text: "Error en el registro de usuario, por favor inténtalo más tarde.",
                  icon: "error",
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
                })
              }
            })
          }else if (emailExist) {
            Swal.fire({
              toast: true,
              text: "El email ingresado ya existe.",
              icon: "error",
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
            })
          } else if (usernameExist) {
            Swal.fire({
              toast: true,
              text: "El nombre de usuario ingresado ya existe.",
              icon: "error",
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
