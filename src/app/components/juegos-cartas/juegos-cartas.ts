import {Component, OnInit, signal} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from '@angular/router';
import Swal from 'sweetalert2';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Producto} from '../../models/Productos';
import {ShoppingCart} from '../../models/ShoppingCart';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';
import {ProductsService} from '../../services/products/products-service';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [ProductsService, ShoppingCartService, UsersService],
  selector: 'app-juegos-cartas',
  styleUrl: '../tienda/tienda.css',
  templateUrl: './juegos-cartas.html',
})
export class JuegosCartas implements OnInit {

  /*
  * @description permite el cambio a formato moneda chilena
  * @param recibe como parámetro una variable de tipo number
  * @returns regresa un elemento con formato moneda ($0.000)
  */
  currency_format = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  })

  readonly cantidad = signal(1)
  readonly productos = signal<Producto[]>([]);
  readonly producto = signal<Producto>({} as Producto)
  readonly loading = signal(true);
  readonly error = signal('');
  readonly shoppingCart = signal<ShoppingCart>({} as ShoppingCart);
  readonly user = signal<Usuarios>({} as Usuarios);


  cantidadForm = new FormGroup({
    cantidad: new FormControl(1)
  })

  constructor(private shoppingCartService: ShoppingCartService, private productsService: ProductsService, private router: Router, private usersService: UsersService) {}

  ngOnInit() {

    this.usersService.getLoggedUser().subscribe({
      next: value => {
        this.user.set(value[0] || [])
      }
    })

    /*
    * @description suscripción a los cambios en el valor de la cantidad de producto
    */
    this.cantidadForm.valueChanges.subscribe(change => {
      this.cantidad.set(change.cantidad || 1)
    })
    this.loadJuegosCartas()
  }

  loadJuegosCartas() {
    this.productsService.getProductsByCategory('juegos-cartas').subscribe({
      next: (response) => {
        let juegosCartas = response.filter(res => res.category === 'juegos-cartas')
        this.productos.set(juegosCartas);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error al cargar los productos:', error);
        this.error.set('Error al cargar los productos. Por favor, inténtalo de nuevo más tarde.');
        this.loading.set(false);
      }
    });
  }

  /*
  * @description función que permite agregar un producto al carro de compras a través del servicio de carrito de compras, donde crear o actualiza el carrito de compras según corresponda.
  * @param recibe como parámetro una variable de tipo string que es el identificador del producto
  *
  */
  addToCart(id: string){

    if(this.user()) {
      this.shoppingCartService.getCart().subscribe({
        next: (cart) => {

          let user_cart = cart.findIndex(c => c.id === this.user().id)

          if (cart[user_cart]) {
            // Si el carrito existe, actualizamos los items
            const existingItemIndex = cart[user_cart].items.findIndex(item => item.producto.id === id);
            if (existingItemIndex !== -1) {
              // Si el producto ya está en el carrito, actualizamos la cantidad
              cart[user_cart].items[existingItemIndex].quantity = this.cantidad();

              if (cart[user_cart].items[existingItemIndex].producto.stock < this.cantidad()) {
                Swal.fire({
                  toast: true,
                  text: 'No existe stock suficiente para la cantidad de producto que deseas.',
                  icon: 'error',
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
              }else {
                this.shoppingCartService.updateCart(this.user().id, cart[user_cart].items, new Date()).subscribe({
                  next: () => {
                    Swal.fire({
                      title: 'Éxito',
                      text: 'Producto agregado al carrito',
                      icon: 'success',
                      showConfirmButton: true,
                      confirmButtonText: 'Ir al Carrito',
                      showCancelButton: true,
                      cancelButtonText: 'Seguir Comprando',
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
                    }).then((result) => {
                      if(result.isConfirmed) {
                        this.router.navigate(['/cart']).then(() => {
                          window.location.reload();
                        });
                      }else {
                        return
                      }
                    });
                  }
                })
              }
            } else {
              // Si el producto no está en el carrito, se agrega
              this.productsService.getProduct(id).subscribe({
                next: (item) => {
                  this.producto.set(item)

                  if (this.producto().stock < this.cantidad()) {
                    Swal.fire({
                      toast: true,
                      text: 'No existe stock suficiente para la cantidad de producto que deseas.',
                      icon: 'error',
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
                  }else {
                    cart[user_cart].items.push({producto: item, quantity: this.cantidad()})
                    this.shoppingCartService.updateCart(this.user().id, cart[user_cart].items, new Date()).subscribe({
                      next: () => {
                        Swal.fire({
                          title: 'Éxito',
                          text: 'Producto agregado al carrito',
                          icon: 'success',
                          showConfirmButton: true,
                          confirmButtonText: 'Ir al Carrito',
                          showCancelButton: true,
                          cancelButtonText: 'Seguir Comprando',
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
                        }).then((result) => {
                          if(result.isConfirmed) {
                            this.router.navigate(['/cart']).then(() => {
                              window.location.reload();
                            })
                          }
                        });
                      },
                      error: (error) => {
                        console.error('Error al actualizar el carrito:', error);
                        Swal.fire({
                          toast: true,
                          text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
                          icon: 'error',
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
                    });
                  }
                }
              })
            }
          } else {
            // Si el carrito no existe, se crea
            this.productsService.getProduct(id).subscribe({
              next: (item) => {

                if (item.stock < this.cantidad()){
                  Swal.fire({
                    toast: true,
                    text: 'No existe stock suficiente para la cantidad de producto que deseas.',
                    icon: 'error',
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
                }else{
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
                        cancelButtonText: 'Seguir Comprando',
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
                      }).then((result) => {
                        if(result.isConfirmed) {
                          this.router.navigate(['/cart']).then(() => {
                            window.location.reload();
                          });
                        }else {
                          return
                        }
                      });
                    },
                    error: (error) => {
                      console.error('Error al crear el carrito:', error);
                      Swal.fire({
                        toast: true,
                        text: 'No se pudo el producto. Por favor, inténtalo de nuevo más tarde.',
                        icon: 'error',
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
                  });
                }
              },
              error: (error) => {
                console.log('Error al obtener el producto:', error)
                Swal.fire({
                  toast: true,
                  text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
                  icon: 'error',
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
            })
          }
        },
        error: (error) => {
          console.error('Error al obtener el carrito:', error);
          Swal.fire({
            toast: true,
            text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
            icon: 'error',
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
      });
    }else {
      Swal.fire({
        title: 'Error',
        text: 'Debes iniciar sesión para agregar productos al carrito',
        icon: 'error',
        background: '#252527',
        color: '#f2f1ee',
        cancelButtonColor: '#c10016',
        confirmButtonColor: "#ff8a1c",
        confirmButtonText: 'Iniciar Sesión',
        showConfirmButton: true,
        cancelButtonText: 'Crear Cuenta',
        showCancelButton: true,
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
          this.router.navigate(['/sign-in']).then(() => {
            window.location.reload();
          });
        } else if (result.isConfirmed) {
          this.router.navigate(['/sign-up']).then(() => {
            window.location.reload();
          });
        }else {
          return
        }
      });
    }

  }
}
