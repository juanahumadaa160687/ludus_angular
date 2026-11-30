import {Component} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {getItem, getSessionStorage, saveItem, saveSessionStorage} from '../../utils/storage';
import Swal from 'sweetalert2';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    ReactiveFormsModule,
  ],
  selector: 'app-tienda',
  styleUrl: './tienda.css',
  templateUrl: './tienda.html',
})
export class Tienda {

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

  sale_products: any;

  cantidad = 1;

  constructor(private router: RouterOutlet) {
    let productos = getItem('productos') || [];
    this.sale_products = productos.filter((producto: any) => producto.sale === true) || [];
  }

  /*
  * @description función que permite agregar un producto al carro de compras
  * @param recibe como parámetro una variable de tipo string que es el identificador del producto
  * @returns no regresa un valor
  */
  ngOnInit() {
    /*
    * @description suscripción a los cambios en el valor de la cantidad de producto
    */
    this.cantidadForm.valueChanges.subscribe(change => {
      this.cantidad = change.cantidad || 1
    })
  }

  addToCart(guid: string){

    let user = getSessionStorage('usuario')

    if (user){

      let productos = getItem('productos') || [];

      let producto = productos.find((producto: any) => producto.guid === guid);

      let shoppingCart = getSessionStorage('cart') || [];

      let item = {
        guid: producto.guid,
        name: producto.name,
        category: producto.category,
        image: producto.image,
        price: producto.price,
        qty: this.cantidad,
      }

      shoppingCart.push(item);

      saveSessionStorage('cart', shoppingCart)

      window.location.href='/cart'
    }
    else{
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Debes iniciar sesión para comprar',
        theme: 'dark',
        showCancelButton: true,
        cancelButtonColor: '#ff8080',
        cancelButtonText: 'Cancelar',
        showConfirmButton: true,
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'Iniciar Sesión',
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href='/sign-in'
        } else{
          window.location.reload();
        }
      })
    }
  }
}
