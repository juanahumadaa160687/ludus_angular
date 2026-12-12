import {ChangeDetectorRef, Component, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {ShoppingCart} from '../../models/ShoppingCart';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';
import {Producto} from '../../models/Productos';
import {Usuarios} from '../../models/Usuarios';
import {UsersService} from '../../services/users/users-service';

@Component({
  imports: [
    RouterOutlet,
    FormsModule,
    RouterLink,
    ReactiveFormsModule
  ],
  providers: [ShoppingCartService, UsersService],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {

  /*
  * @description permite el cambio a formato moneda chilena
  * @param recibe como parámetro una variable de tipo number
  * @returns regresa un elemento con formato moneda ($0.000)
  */
  currency_format = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  })

  readonly cart = signal<ShoppingCart>({} as ShoppingCart);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly cart_items = signal([{producto: {} as Producto, quantity: 1}]);
  readonly subtotal = signal(0);
  readonly cantidad = signal(0);
  readonly usuario = signal<Usuarios>({} as Usuarios);

  cantidadForm!: FormGroup;

  value: any[] = []

  constructor(private usersService: UsersService, private shoppingCartService: ShoppingCartService) {}

  ngOnInit() {
    this.loadItems();
    this.calcularSubtotal();

    this.usersService.getLoggedUser().subscribe({
      next: user => {
        if (user[0].role !== 'cliente' || !user[0]) {
          window.location.href = '/login';
        }else {
          this.usuario.set(user[0]);
        }
      }
    })
  }

  loadItems(){
    this.loading.set(true); this.error.set('');
    this.shoppingCartService.getCart(this.usuario().id).subscribe({
      next: data => {
        this.cart.set(data);
        let items: any[] = [];

        data.items.forEach((product, index) => {
          items.push(product);
          this.value.push({index: index, cantidad: product.quantity});
        })
        this.cart_items.set(items)
        this.loading.set(false);
      },
      error: (error: any) => {
        console.log("Error al cargar los productos:", error);
        this.error.set('Error al cargar los productos. Por favor, inténtalo de nuevo más tarde.');
        this.loading.set(false);
      }
    })
  }

  calcularSubtotal(){
    this.shoppingCartService.getCart(this.usuario().id).subscribe({
      next: items => {
        let sub = 0;
        items.items.forEach((valor) => {
          sub += valor.producto.price * valor.quantity;
        })
        this.subtotal.set(sub)
      }
    })
  }

  /*
* @description función que permite eliminar un producto del carro de compras
* @param identificador del producto a eliminar
*/
  deleteItem(id: string) {
    this.shoppingCartService.getCart(this.usuario().id).subscribe({
      next: data => {
        const index = data.items.findIndex(((producto: any) => producto.id === id))
        data.items.splice(index, 1);
        this.calcularSubtotal()
      },
      error: (error: any) => {
        console.log('Error al eliminar el producto:', error);
      }
    })
  }

  onChange(id: string){
    this.shoppingCartService.getCart(this.usuario().id).subscribe({
      next: data => {
        let index = data.items.findIndex((producto: any) => producto.producto.id === id);

        data.items[index].quantity = this.value[index].cantidad

        this.value[index].cantidad = data.items[index].quantity

        this.shoppingCartService.updateCart(data.items, new Date().toString()).subscribe({
          next: () => {
            this.calcularSubtotal()
            this.loadItems()
          }
        })
      }
    })
  }
}
