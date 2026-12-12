import {Component, OnInit, signal} from '@angular/core';
import {ShoppingCartService} from '../../services/shopping-cart/shopping-cart-service';
import {PaymentService} from '../../services/payment/payment-service';
import {ShoppingCart} from '../../models/ShoppingCart';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {RouterOutlet} from '@angular/router';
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

  constructor(private productsService: ProductsService, private shoppingCartService: ShoppingCartService, private paymentService: PaymentService, private usersService: UsersService, private citiesService: CitiesService, private salesService: SalesService) {
  }

  ngOnInit() {

    this.citiesService.getCities().subscribe({
      next: data => {
        this.regiones.set(data)
      }
    })

    this.usersService.getLoggedUser().subscribe({
      next: data => {
        if (data[0].role !== 'cliente' || !data[0]){
          window.location.href='/login'
        }else {
          this.usuario.set(data[0])
          this.direccionForm.controls['direccion'].setValue(data[0].address)
        }
      }
    })

    this.shoppingCartService.getCart(this.usuario().id).subscribe({
      next: data => {
        let subtotal = 0
        data.items.forEach((item) => {
          subtotal += item.quantity * item.producto.price
        })
        this.subtotal.set(subtotal)
        this.shoppingCart.set(data)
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
        this.shoppingCartService.getCart(this.usuario().id).subscribe({
          next: value => {
            let productos: any;
            value.items.forEach(v => {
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
          theme: 'dark',
        }).then(() => {

          productos.forEach(p => {
            this.productsService.updateStock(p.producto.id, p.producto.stock -1).subscribe({
              next: () => {
                console.log(p.producto.stock)
                this.productsService.getProduct(p.producto.id).subscribe({
                  next: value => {
                    console.log(value.stock)
                  }
                })
              }
            })
            this.shoppingCartService.deleteCart(this.usuario().id).subscribe({
              next: () => {
                window.location.href='/home'
              }
            })
          })
        })
      }
    })
  }
}
