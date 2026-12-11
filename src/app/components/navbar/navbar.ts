import {Component, OnInit, signal} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {clearSessionStorage, getSessionStorage} from '../../utils/storage';
import {RouterLink} from '@angular/router';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';

@Component({
  imports: [
    NgOptimizedImage,
    RouterLink
  ],
  providers: [UsersService],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {

  usuario = signal<Usuarios>({} as Usuarios);

  constructor(private usersService: UsersService) {}

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: success => {
        this.usuario.set(success[0])
      }
    })
  }

  /*
  * @description función para cerrar sesión
  */
  signOut(){
    this.usersService.updateUserStatus(this.usuario().id, false, this.usuario().logged_at).subscribe({
      next: () => {
        window.location.href="/home";
      }
    })
  }
}
