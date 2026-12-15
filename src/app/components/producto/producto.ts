import {Component, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink, RouterOutlet} from '@angular/router';
import {getSessionStorage} from '../../utils/storage';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import Swal from 'sweetalert2';
import {ShoppingCart} from '../../models/ShoppingCart';
import {ProductsService} from '../../services/products/products-service';
import {Producto as Product} from '../../models/Productos';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';
import {Usuarios} from '../../models/Usuarios';
import {UsersService} from '../../services/users/users-service';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [ProductsService, ShoppingCartService, UsersService],
  selector: 'app-producto',
  styleUrl: './producto.css',
  templateUrl: './producto.html',
})
export class Producto {

  /*
  * @description permite el cambio a formato moneda chilena
  * @param recibe como parámetro una variable de tipo number
  * @returns regresa un elemento con formato moneda ($0.000)
  */
  currency_format = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  })

  /*
  * @description formulario que recoge la cantidad de producto seleccionada
  */
  cantidadForm = new FormGroup({
    cantidad: new FormControl(1)
  })

  readonly producto = signal<Product>({} as Product)
  readonly shoppingCart = signal<ShoppingCart>({} as ShoppingCart);
  readonly cantidad = signal(1)
  readonly user = signal<Usuarios>({} as Usuarios)

  id = ''

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private productsService: ProductsService, private shoppingCartService: ShoppingCartService, private usersService: UsersService) {
    this.id = this.activatedRoute.snapshot.params['id'] || '';
  }

  ngOnInit() {

    this.usersService.getLoggedUser().subscribe({
      next: value => {
        this.user.set(value[0])
      }
    })

    /*
    * @description suscripción a los cambios en el valor de la cantidad de producto
    */
    this.cantidadForm.valueChanges.subscribe(change => {
      this.cantidad.set(change.cantidad || 1)
    })

    this.productsService.getProduct(this.id).subscribe(product => {
      this.producto.set(product)
    })

  }

  /*
  * @description función que permite agregar un producto al carro de compras a través del servicio de carrito de compras, donde crear o actualiza el carrito de compras según corresponda.
  * @param recibe como parámetro una variable de tipo string que es el identificador del producto
  */
  addToCart(id: string) {

    if(this.user().id !== '') {
      this.shoppingCartService.getCart().subscribe({
        next: (cart) => {

          let user_cart = cart.findIndex(c => c.id === this.user().id)

          if (cart[user_cart]) {
            // Si el carrito existe, actualizamos los items
            const existingItemIndex = cart[user_cart].items.findIndex(item => item.producto.id === id);
            if (existingItemIndex !== -1) {
              // Si el producto ya está en el carrito, actualizamos la cantidad
              cart[user_cart].items[existingItemIndex].quantity += this.cantidad();
              this.shoppingCartService.updateCart(this.user().id, cart[user_cart].items, new Date()).subscribe({
                next: () => {
                  Swal.fire({
                    title: 'Éxito',
                    text: 'Producto agregado al carrito',
                    icon: 'success',
                    confirmButtonText: 'Ir al carrito',
                    background: '#252527',
                    color: '#f2f1ee',
                    cancelButtonColor: '#c10016',
                    confirmButtonColor: "#ff8a1c",
                    cancelButtonText: 'Seguir Comprando',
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
                    if(result.isConfirmed) {
                      this.router.navigate(['/cart']);
                    }else{
                      return
                    }
                  });
                }
              })
            } else {
              // Si el producto no está en el carrito, lo agregamos
              this.productsService.getProduct(id).subscribe({
                next: (item) => {
                  this.producto.set(item)
                  cart[user_cart].items.push({producto: item, quantity: this.cantidad()})
                  this.shoppingCartService.updateCart(this.user().id, cart[user_cart].items, new Date()).subscribe({
                    next: () => {
                      Swal.fire({
                        title: 'Éxito',
                        text: 'Producto agregado al carrito',
                        icon: 'success',
                        confirmButtonText: 'Ir al carrito',
                        background: '#252527',
                        color: '#f2f1ee',
                        cancelButtonColor: '#c10016',
                        confirmButtonColor: "#ff8a1c",
                        cancelButtonText: 'Seguir Comprando',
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
                        if(result.isConfirmed) {
                          this.router.navigate(['/cart']);
                        }else{
                          return
                        }
                      });
                    },
                    error: (error) => {
                      console.error('Error al actualizar el carrito:', error);
                      Swal.fire({
                        text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
                        icon: 'error',
                        toast: true,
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
                  });
                }
              })
            }
          } else {
            // Si el carrito no existe, lo creamos
            this.productsService.getProduct(id).subscribe({
              next: (item) => {
                let shop_cart: ShoppingCart = {
                  id: this.user().id,
                  items: [
                    {
                      producto: item,
                      quantity: this.cantidad()
                    }
                  ],
                  created_at: new Date(),
                  updated_at: new Date(),
                }
                this.shoppingCartService.createCart(shop_cart).subscribe({
                  next: () => {
                    Swal.fire({
                      title: 'Éxito',
                      text: 'Producto agregado al carrito',
                      icon: 'success',
                      confirmButtonText: 'Ir al carrito',
                      background: '#252527',
                      color: '#f2f1ee',
                      cancelButtonColor: '#c10016',
                      confirmButtonColor: "#ff8a1c",
                      cancelButtonText: 'Seguir Comprando',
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
                      if(result.isConfirmed) {
                        this.router.navigate(['/cart']);
                      }else{
                        return
                      }
                    });
                  },
                  error: (error) => {
                    console.error('Error al crear el carrito:', error);
                    Swal.fire({
                      text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
                      icon: 'error',
                      toast: true,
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
                });
              },
              error: (error) => {
                console.log('Error al obtener el producto:', error)
                Swal.fire({
                  text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
                  icon: 'error',
                  toast: true,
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
            })
          }
        },
        error: (error) => {
          console.error('Error al obtener el carrito:', error);
          Swal.fire({
            text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
            icon: 'error',
            toast: true,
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
      });
    }else {
      Swal.fire({
        title: 'Error',
        text: 'Debes iniciar sesión para agregar productos al carrito',
        icon: 'error',
        confirmButtonText: 'Iniciar Sesión',
        showConfirmButton: true,
        cancelButtonText: 'Crear Cuenta',
        showCancelButton: true,
        background: '#252527',
        color: '#f2f1ee',
        cancelButtonColor: '#c10016',
        confirmButtonColor: "#ff8a1c",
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
      }).then(result => {
        if (result.isConfirmed) {
          this.router.navigate(['/sign-in']);
        } else {
          this.router.navigate(['/sign-up']);
        }
      });
    }
  }
}
