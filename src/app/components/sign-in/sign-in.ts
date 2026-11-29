import { Component } from '@angular/core';
import {Router, RouterLink, RouterOutlet} from "@angular/router";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {getItem, saveSessionStorage} from '../../utils/storage';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    RouterLink
  ],
  selector: 'app-sign-in',
  styleUrl: './sign-in.css',
  templateUrl: './sign-in.html',
})
export class SignIn {

  signInForm!: FormGroup;

  constructor(private routerOutlet: RouterOutlet, private formBuilder: FormBuilder, private router: Router) {
    this.signInForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  onSubmit() {

    let usuarios = getItem('usuarios') || [];

    let usuario: any = usuarios.find((user: any) => user.username === this.signInForm.value.username);

    if (this.signInForm.valid) {

      if (usuario && usuario.password === this.signInForm.value.password) {
        saveSessionStorage('usuario', usuario)
        this.router.navigate(['/tienda']);
      } else{

      }
    }
  }

  clearForm() {
    this.signInForm.reset();
  }
}
