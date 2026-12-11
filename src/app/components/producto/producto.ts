import {Component, signal} from '@angular/core';
import {ActivatedRoute, RouterLink, RouterOutlet} from '@angular/router';
import {getSessionStorage} from '../../utils/storage';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import Swal from 'sweetalert2';
import {ShoppingCart} from '../../models/ShoppingCart';
import {ProductsService} from '../../services/products/products-service';
import {Producto as Product} from '../../models/Productos';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [ProductsService, ShoppingCartService],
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

  user = getSessionStorage('usuario') || {};

  readonly producto = signal<Product>({} as Product)
  readonly shoppingCart = signal<ShoppingCart>({} as ShoppingCart);
  readonly cantidad = signal(1)

  id = ''

  constructor(private router: RouterOutlet, private activatedRoute: ActivatedRoute, private productsService: ProductsService, private shoppingCartService: ShoppingCartService) {
    this.id = this.activatedRoute.snapshot.params['id'];
  }

  ngOnInit() {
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
  * @description función que permite agregar un producto al carro de compras
  */
  addToCart(id: string) {

    if(this.user.id !== '') {
      this.shoppingCartService.getCart(this.user.id).subscribe({
        next: (cart) => {
          if (cart) {
            // Si el carrito existe, actualizamos los items
            const existingItemIndex = cart.items.findIndex(item => item.producto.id === id);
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
                    cancelButtonColor: '#d33'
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
              this.productsService.getProduct(id).subscribe({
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
                        cancelButtonColor: '#d33'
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
            this.productsService.getProduct(id).subscribe({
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
                        window.location.href='/cart'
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
        cancelButtonColor: '#d33'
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
