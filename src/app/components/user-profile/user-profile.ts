import { Component } from '@angular/core';
import {ActivatedRoute, RouterOutlet} from '@angular/router';
import {getItem, getSessionStorage} from '../../utils/storage';

@Component({
  imports: [
    RouterOutlet
  ],
  selector: 'app-user-profile',
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile {

  usuario: any;

  constructor(private router: RouterOutlet, private activatedRouter: ActivatedRoute) {

    this.usuario = getSessionStorage('usuario') || {};

  }

}
