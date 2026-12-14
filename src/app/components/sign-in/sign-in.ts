import {Component, OnInit, signal} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from "@angular/router";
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

  constructor(private formBuilder: FormBuilder, private usersService: UsersService, private router: Router) {
    this.signInForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: success => {
        if (success[0]) {
          Swal.fire({
            toast: true,
            icon: 'error',
            title: 'Algo anda mal...',
            text: 'Ya has iniciado sesión, serás redirigido al Home',
            showConfirmButton: false,
            position: "top-end",
            timer: 4000,
            background: '#f2f1ee',
            color: '#4b4b4c',
            timerProgressBar: true,
          }).then(() =>{
            this.router.navigate(['/home']).then(() => {
              window.location.reload();
            });
          })
        }
      }
    })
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
            this.usersService.updateUserStatus(this.usuario()[0].id, true, new Date()).subscribe({
              next: () => {

                if(this.usuario()[0].role === 'administrador'){
                  Swal.fire({
                    icon: 'success',
                    titleText: 'Éxito',
                    text: `Bienvenido ${this.usuario()[0].first_name} ${this.usuario()[0].last_name}`,
                    confirmButtonText: 'Aceptar',
                    confirmButtonColor: '#ff8a1c',
                    background: '#252527',
                    color: '#f2f1ee',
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
                      this.router.navigate(['/admin']).then(() => {
                        window.location.reload();
                      });
                    }
                  })
                }else if (this.usuario()[0].role === 'cliente'){
                  Swal.fire({
                    icon: 'success',
                    title: 'Éxito',
                    text: `Bienvenido ${this.usuario()[0].first_name} ${this.usuario()[0].last_name}`,
                    confirmButtonText: 'Aceptar',
                    confirmButtonColor: '#ff8a1c',
                    background: '#252527',
                    color: '#f2f1ee',
                    allowOutsideClick: false,
                    allowEscapeKey: false,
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
                  }).then((result) => {
                    if (result.isConfirmed) {
                      this.router.navigate(['/tienda']).then(() => {
                        window.location.reload();
                      });
                    }
                  })
                }
              }
            })
          }else {
            Swal.fire({
              toast: true,
              icon: 'error',
              text: 'Usuario o contraseña incorrectos. Por favor, inténtalo de nuevo.',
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
        }
      });
    } else {
      Swal.fire({
        toast: true,
        icon: 'error',
        text: 'Por favor, completa todos los campos requeridos.',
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
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearForm() {
    this.signInForm.reset();
  }
}
