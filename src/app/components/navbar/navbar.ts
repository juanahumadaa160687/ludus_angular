import {Component, OnInit, signal} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {Router, RouterLink} from '@angular/router';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';

@Component({
  imports: [
    NgOptimizedImage,
    RouterLink
  ],
  providers: [UsersService, ShoppingCartService],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {

  usuario = signal<Usuarios>({} as Usuarios);

  constructor(private usersService: UsersService, private router: Router, private shoppingCartService: ShoppingCartService) {}

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: success => {
          this.usuario.set(success[0] || [])
      }
    })
  }

  /*
  * @description función para cerrar sesión
  */
  signOut(){
    this.shoppingCartService.deleteCart(this.usuario().id).subscribe({
      next: () => {
        this.usersService.updateUserStatus(this.usuario().id, false, this.usuario().logged_at).subscribe({
          next: () => {
            this.router.navigate(['/home']).then(() => {
              window.location.reload();
            });
          }
        })
      }
    })
  }
}
