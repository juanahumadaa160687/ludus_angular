import {Component, OnInit, signal} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from '@angular/router';
import Swal from 'sweetalert2';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ProductsService} from '../../services/products/products-service';
import {HttpClientModule} from '@angular/common/http';
import {Producto} from '../../models/Productos';
import {ShoppingCart} from '../../models/ShoppingCart';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';
import {getSessionStorage} from '../../utils/storage';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [ProductsService, ShoppingCartService],
  selector: 'app-tienda',
  styleUrl: './tienda.css',
  templateUrl: './tienda.html',
})
export class Tienda implements OnInit {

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

  readonly productos = signal<Producto[]>([]);
  readonly producto = signal<Producto>({} as Producto)
  readonly loading = signal(true);
  readonly error = signal('');
  readonly shoppingCart = signal<ShoppingCart>({} as ShoppingCart);
  readonly cantidad = signal(1)

  user = getSessionStorage('usuario') || {};

  constructor(private productsService: ProductsService, private shoppingCartService: ShoppingCartService, private router: Router) {}

  /*
  * @description función que permite agregar un producto al carro de compras
  * @param recibe como parámetro una variable de tipo string que es el identificador del producto
  * @returns no regresa un valor
  */
  ngOnInit(): void {
    /*
    * @description suscripción a los cambios en el valor de la cantidad de producto
    */

    this.cantidadForm.valueChanges.subscribe(change => {
      this.cantidad.set(change.cantidad || 1)
    })
    this.loadProducts()
  }

  loadProducts() {
    this.loading.set(true); this.error.set('');
    this.productsService.getOnSaleProducts().subscribe({
      next: (response) => {
        this.productos.set(response);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error al cargar los productos:', error);
        this.error.set('Error al cargar los productos. Por favor, inténtalo de nuevo más tarde.');
        this.loading.set(false);
      }
    });
  }

  addToCart(producto_id: string) {

    if(this.user.id !== '') {
      this.shoppingCartService.getCart(this.user.id).subscribe({
        next: (cart) => {
          if (cart) {
            // Si el carrito existe, actualizamos los items
            const existingItemIndex = cart.items.findIndex(item => item.producto.id === producto_id);
            if (existingItemIndex !== -1) {
              // Si el producto ya está en el carrito, actualizamos la cantidad
              cart.items[existingItemIndex].quantity += this.cantidad();
              this.shoppingCartService.updateCart(cart.items, new Date().toString()).subscribe({
                next: () => {
                  Swal.fire({
                    title: 'Éxito',
                    text: 'Producto agregado al carrito',
                    icon: 'success',
                    theme: 'dark',
                    showConfirmButton: true,
                    confirmButtonText: 'Ir al Carrito',
                    confirmButtonColor: '#3085d6',
                    showCancelButton: true,
                    cancelButtonText: 'Seguir Comprando',
                    cancelButtonColor: '#ff8080'
                  }).then((result) => {
                    if(result.isConfirmed) {
                      window.location.href='/cart'
                    }else{
                      return
                    }
                  });
                }
              })
            } else {
              // Si el producto no está en el carrito, lo agregamos
              this.productsService.getProduct(producto_id).subscribe({
                next: (item) => {
                  this.producto.set(item)
                  cart.items.push({producto: item, quantity: this.cantidad()})
                  this.shoppingCartService.updateCart(cart.items, new Date().toString()).subscribe({
                    next: () => {
                      Swal.fire({
                        title: 'Éxito',
                        text: 'Producto agregado al carrito',
                        icon: 'success',
                        theme: 'dark',
                        showConfirmButton: true,
                        confirmButtonText: 'Ir al Carrito',
                        confirmButtonColor: '#3085d6',
                        showCancelButton: true,
                        cancelButtonText: 'Seguir Comprando',
                        cancelButtonColor: '#ff8080'
                      }).then((result) => {
                        if(result.isConfirmed) {
                          window.location.href='/cart'
                        }else{
                          return
                        }
                      });
                    },
                    error: (error) => {
                      console.error('Error al actualizar el carrito:', error);
                      Swal.fire({
                        title: 'Error',
                        text: 'No se pudo actualizar el carrito. Por favor, inténtalo de nuevo más tarde.',
                        icon: 'error',
                        theme: 'dark',
                        confirmButtonText: 'Aceptar'
                      });
                    }
                  });
                }
              })
            }
          } else {
            // Si el carrito no existe, lo creamos
            this.productsService.getProduct(producto_id).subscribe({
              next: (item) => {
                let shop_cart: ShoppingCart = {
                  id: this.user.id,
                  items: [
                    {
                      producto: item,
                      quantity: this.cantidad()
                    }
                  ],
                  created_at: new Date().toString(),
                  updated_at: new Date().toString(),
                }
                this.shoppingCartService.createCart(shop_cart).subscribe({
                  next: () => {
                    Swal.fire({
                      title: 'Éxito',
                      text: 'Producto agregado al carrito',
                      icon: 'success',
                      theme: 'dark',
                      confirmButtonText: 'Aceptar'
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
                      title: 'Error',
                      text: 'No se pudo crear el carrito. Por favor, inténtalo de nuevo más tarde.',
                      icon: 'error',
                      theme: 'dark',
                      confirmButtonText: 'Aceptar'
                    });
                  }
                });
              },
              error: (error) => {
                console.log('Error al obtener el producto:', error)
                Swal.fire({
                  title: 'Error',
                  text: 'No se pudo agregar el producto. Por favor, inténtalo de nuevo más tarde.',
                  icon: 'error',
                  theme: 'dark',
                  confirmButtonText: 'Aceptar'
                });
              }
            })
          }
        },
        error: (error) => {
          console.error('Error al obtener el carrito:', error);
          Swal.fire({
            title: 'Error',
            text: 'No se pudo obtener el carrito. Por favor, inténtalo de nuevo más tarde.',
            icon: 'error',
            theme: 'dark',
            confirmButtonText: 'Aceptar'
          });
        }
      });
    }else {
      Swal.fire({
        title: 'Error',
        text: 'Debes iniciar sesión para agregar productos al carrito',
        icon: 'error',
        theme: 'dark',
        confirmButtonText: 'Iniciar Sesión',
        showConfirmButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonText: 'Cancelar',
        showCancelButton: true,
        cancelButtonColor: '#ff8080'
      }).then(result => {
        if (result.isConfirmed) {
          window.location.href = '/sign-in';
        } else {
          return
        }
      });
    }
  }
}
