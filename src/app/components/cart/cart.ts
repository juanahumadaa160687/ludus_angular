import {ChangeDetectorRef, Component, signal} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from '@angular/router';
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
import {ProductsService} from '../../services/products/products-service';
import Swal from 'sweetalert2';

@Component({
  imports: [
    RouterOutlet,
    FormsModule,
    RouterLink,
    ReactiveFormsModule
  ],
  providers: [ShoppingCartService, UsersService, ProductsService],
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

  constructor(private usersService: UsersService, private shoppingCartService: ShoppingCartService, private router: Router, private productsService: ProductsService) {}

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: user => {
        if (!user[0] || user[0].role !== 'cliente') {
          Swal.fire({
            icon: 'error',
            text: 'Debes iniciar sesión para comprar',
            showConfirmButton: false,
            toast: true,
            position: "top-end",
            timer: 1000,
            background: '#f2f1ee',
            color: '#4b4b4c',
            timerProgressBar: true,
            allowOutsideClick: false,
            allowEscapeKey: false
          }).then(() => {
            this.router.navigate(['/sign-in'])
          })
        }else {
          this.usuario.set(user[0]);
        }
      }
    })

    this.loadItems();
    this.calcularSubtotal();
  }

  loadItems(){
    this.loading.set(true); this.error.set('');
    this.shoppingCartService.getCart().subscribe({
      next: data => {

        let user_cart = data.findIndex(index => index.id === this.usuario().id)
        this.cart.set(data[user_cart] || []);

        let items: any[] = [];

        if (!data[user_cart]) {
          this.loading.set(false);
          this.cart_items.set(items)
        }else {
          data[user_cart].items.forEach((product, index) => {
            items.push(product);
            this.value.push({index: index, cantidad: product.quantity});
          })
          this.cart_items.set(items)
          this.loading.set(false);
        }
      },
      error: (error: any) => {
        console.log("Error al cargar los productos:", error);
        this.error.set('Error al cargar los productos. Por favor, inténtalo de nuevo más tarde.');
        this.loading.set(false);
      }
    })
  }

  /*
   *@description Función que permite obtener el subtotal de los productos del carrito
   */
  calcularSubtotal(){
    this.shoppingCartService.getCart().subscribe({
      next: items => {

        let cart_index = items.findIndex(item => item.id === this.usuario().id);
        let sub = 0;

        if (!items[cart_index]){
          this.subtotal.set(0)
        }else{
          items[cart_index].items.forEach((valor) => {
            sub += valor.producto.price * valor.quantity;
          })
          this.subtotal.set(sub)
        }
      }
    })
  }

  /*
  * @description función que permite eliminar un producto del carro de compras
  * @param identificador del producto a eliminar
  */
  deleteItem(id: string) {
    let producto = this.cart().items.findIndex(a => a.producto.id === id);
    if (producto !== -1) {
      this.cart().items[producto].quantity -= 1
      if (this.cart().items[producto].quantity < 1) {
        this.cart().items.splice(producto, 1)
        this.shoppingCartService.updateCart(this.usuario().id, this.cart().items, new Date()).subscribe({
          next: () => {
            window.location.reload()
          }
        })
      } else {
        this.shoppingCartService.updateCart(this.usuario().id, this.cart().items, new Date()).subscribe({
          next: () => {
            window.location.reload()
          }
        })
      }
    }
  }

  /*
   * @description Función que permite detectar el cambio del valor de la cantidad del producto, asociada a un producto en particular
   * @params Requiere del identificador del producto
   */
  onChange(id: string){

    let index = this.cart().items.findIndex((producto: any) => producto.producto.id === id);

    let nuevo_stock = this.cart().items[index].producto.stock - this.value[index].cantidad;

    if (nuevo_stock <= 0) {

      Swal.fire({
        toast: true,
        text: 'El producto no tiene stock suficiente.',
        icon: 'error',
        showConfirmButton: false,
        position: "top-end",
        timer: 4000,
        background: '#f2f1ee',
        color: '#4b4b4c',
        timerProgressBar: true,
        showClass: {
          popup: `
                      animate__animated
                      animate__fadeInUp
                      animate__faster
                    `
        },
        hideClass: {
          popup: `
                      animate__animated
                      animate__fadeOutDown
                      animate__faster
                    `
        }
      })
    }else{
      this.cart().items[index].quantity = this.value[index].cantidad
      this.shoppingCartService.updateCart(this.usuario().id, this.cart().items, new Date()).subscribe({
        next: () => {
          this.calcularSubtotal()
          this.loadItems()
        }
      })
    }
  }
}
