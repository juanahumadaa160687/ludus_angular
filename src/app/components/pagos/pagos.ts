import {Component, OnInit, signal} from '@angular/core';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';
import {PaymentService} from '../../services/payment/payment-service';
import {ShoppingCart} from '../../models/ShoppingCart';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {Router, RouterOutlet} from '@angular/router';
import {UsersService} from '../../services/users/users-service';
import {CitiesService} from '../../services/cities/cities-service';
import {Cities} from '../../models/Cities';
import {Usuarios} from '../../models/Usuarios';
import {Pagos as Payment} from '../../models/Pagos';
import Swal from 'sweetalert2';
import {ProductsService} from '../../services/products/products-service';
import {SalesService} from '../../services/sales/sales-service';

@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule
  ],
  providers: [ShoppingCartService, PaymentService, UsersService, CitiesService, ProductsService, SalesService],
  selector: 'app-pagos',
  styleUrl: './pagos.css',
  templateUrl: './pagos.html',
})
export class Pagos implements OnInit {

  /*
  * @description permite el cambio a formato moneda chilena
  * @param recibe como parámetro una variable de tipo number
  * @returns regresa un elemento con formato moneda ($0.000)
  */
  currency_format = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  })

  shoppingCart = signal<ShoppingCart>({} as ShoppingCart);
  valorEnvio = signal(0);
  direccionEntrega = signal('');
  regionEntrega = signal(0);
  comunaEntrega = signal('');
  regiones = signal<Cities[]>([]);
  comunas = signal<Cities>({} as Cities);
  usuario = signal<Usuarios>({} as Usuarios);
  subtotal = signal(0);
  medio_pago = signal('')

  envioForm = new FormGroup({
    valor: new FormControl(0)
  })

  direccionForm = new FormGroup({
    direccion: new FormControl(''),
    region: new FormControl(0),
    comuna: new FormControl('')
  })

  formaPagoForm = new FormGroup({
    medio_pago: new FormControl('')
  })

  constructor(private productsService: ProductsService, private shoppingCartService: ShoppingCartService, private paymentService: PaymentService, private usersService: UsersService, private citiesService: CitiesService, private salesService: SalesService, private router: Router) {
  }

  ngOnInit() {

    this.citiesService.getCities().subscribe({
      next: data => {
        this.regiones.set(data || [])
      }
    })

    this.usersService.getLoggedUser().subscribe({
      next: data => {
        if (data[0].role !== 'cliente' || !data[0]){
          this.router.navigate(['/home']).then(() => {
            window.location.reload();
          });
        }else {
          this.usuario.set(data[0] ||[])
          this.direccionForm.controls['direccion'].setValue(data[0].address)
        }
      }
    })

    this.shoppingCartService.getCart().subscribe({
      next: cart => {

        let user_cart = cart.findIndex(d => d.id === this.usuario().id)

        if(!cart[user_cart]){
          this.subtotal.set(0)
        }else{
          let subtotal = 0
          cart[user_cart].items.forEach((item) => {
            subtotal += item.quantity * item.producto.price
          })
          this.subtotal.set(subtotal)
          this.shoppingCart.set(cart[user_cart])
        }
      }
    })

    this.envioForm.valueChanges.subscribe({
      next: value => {
        this.valorEnvio.set(value.valor || 0)
      }
    })

    this.direccionForm.valueChanges.subscribe({
      next: value => {
        this.direccionEntrega.set(value.direccion || '')
        this.regionEntrega.set(value.region || 0)
        this.citiesService.getComunasByRegion(this.regionEntrega()).subscribe({
          next: data => {
            this.comunas.set(data)
          }
        })
        this.comunaEntrega.set(value.comuna || '')
      }
    })
  }

  /*
   *@description Función que permite crear un nuevo pago.
   */
  createPayment() {

    let id = crypto.randomUUID()
    let total = this.subtotal()
    let region = this.regiones()[this.regionEntrega()].region
    let empresa = '';
    let productos = this.shoppingCart().items

    if(this.valorEnvio() === 12500){
      empresa = 'Bluexpress'
    }else if(this.valorEnvio() === 10500){
      empresa = 'Chilexpress'
    }else if(this.valorEnvio() === 8000){
      empresa = 'Starken'
    }else if(this.valorEnvio() === 0){
      empresa = 'Retiro en Tienda'
    }

    let newPayment: Payment = {
      id: id,
      valor: total,
      metodo_pago: this.medio_pago(),
      user_id: this.usuario().id,
      envio: {
        direccion: this.direccionEntrega(),
        comuna: this.comunaEntrega(),
        region: region,
        empresa: empresa,
        valor: this.valorEnvio(),
      },
      estado: 'Pagado',
      created_at: new Date()
    }
    this.paymentService.createPayment(newPayment).subscribe({
      next: () => {
        this.shoppingCartService.getCart().subscribe({
          next: cart => {
            let productos: any;

            let user_cart = cart.findIndex(d => d.id === this.usuario().id)

            cart[user_cart].items.forEach(v => {
              productos.push({category: v.producto.category, price: v.producto.price, quantity: v.quantity})
            })
            let newSale = {
              id: id,
              month: new Date().getMonth(),
              year: new Date().getFullYear(),
              total: total,
              items: productos
            }
            this.salesService.createSale(newSale).subscribe({
              error: err => {
                console.log(err)
                Swal.fire({
                  icon: 'error',
                  text: 'No se ha podido completar el pago, intente nuevamente.',
                  toast: true,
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
                })
              }
            })
          }
        })
      },
      complete: () => {
        Swal.fire({
          icon: "success",
          title: "Éxito",
          text: "Pago realizado correctamente, recibirá un correo de confirmación",
          background: '#252527',
          color: '#f2f1ee',
          confirmButtonColor: "#ff8a1c",
          confirmButtonText: 'Aceptar',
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
          if (result.isConfirmed) {
            productos.forEach(p => {
              this.productsService.updateStock(p.producto.id, p.producto.stock - p.quantity).subscribe({
                next: () => {}
              })
              this.shoppingCartService.deleteCart(this.usuario().id).subscribe({
                next: () => {
                  this.router.navigate(['/home']);
                }
              })
            })
          }
        })
      }
    })
  }
}
