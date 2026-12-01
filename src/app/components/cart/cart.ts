import {Component, SimpleChanges} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {getItem, getSessionStorage, saveItem, saveSessionStorage} from '../../utils/storage';
import Swal from 'sweetalert2';

@Component({
  imports: [
    RouterOutlet,
    FormsModule,
    RouterLink,
    ReactiveFormsModule
  ],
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

  /*
  * @description formulario que recoge el courrier seleccionado
  */
  envioForm = new FormGroup({
    courrier: new FormControl(0)
  })

  /*
  * @description formulario que recoge el metodo de pago seleccionado
  */
  metodoPagoForm = new FormGroup({
    pago: new FormControl('')
  })

  subtotal = 0;
  total = 0;
  envio = 0;

  shopping_cart = getSessionStorage('cart') || [];

  constructor(private router: RouterOutlet) {
    /*
    * @description suma de los precios de los productos del carro de compras según la cantidad de producto
    */
    this.subtotal = this.shopping_cart.reduce((total: any, item: any) => {
      return total + item.price * item.qty;
    }, 0)
  }

  ngOnInit() {
    /*
    * @description suscripción a los cambios en el valor del courrier para el envío y cálculo del total de la compra
    */
    this.envioForm.valueChanges.subscribe(change => {
      this.envio = change.courrier || 0
      this.total = this.subtotal + parseInt(String(this.envio))
    })
  }

  /*
* @description función que permite eliminar un producto del carro de compras
* @param identificador del producto a eliminar
*/
  deleteProduct(guid: string){
    let index = this.shopping_cart.findIndex((item: any) => item.guid === guid)

    Swal.fire({
      icon: 'warning',
      title: '¿Estás seguro?',
      theme: 'dark',
      showCancelButton: true,
      cancelButtonColor: '#ff8080',
      showConfirmButton: true,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Sí',
    }).then(result => {
      if (result.isConfirmed) {
        this.shopping_cart.splice(index, 1);
        saveSessionStorage('cart', this.shopping_cart)
        window.location.reload();
      } else {
        window.location.reload();
      }
    })
  }

}
