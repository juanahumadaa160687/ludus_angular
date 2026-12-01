import { Component } from '@angular/core';
import {ActivatedRoute, RouterLink, RouterOutlet} from '@angular/router';
import {clearSessionStorage, getItem, getSessionStorage, saveItem, saveSessionStorage} from '../../utils/storage';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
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

  producto: any;

  cantidad = 1;

  constructor(private router: RouterOutlet, private activatedRoute: ActivatedRoute) {
    let producto_id = this.activatedRoute.snapshot.params['id'];
    let productos = getItem('productos') || [];
    this.producto = productos.find((producto: any) => producto.guid === producto_id) || {};
  }

  ngOnInit() {
    /*
    * @description suscripción a los cambios en el valor de la cantidad de producto
    */
    this.cantidadForm.valueChanges.subscribe(change => {
      this.cantidad = change.cantidad || 1
    })
  }

  /*
  * @description función que permite agregar un producto al carro de compras
  */
  addToCart(){

    let user = getSessionStorage('usuario')

    if(user){
      let shoppingCart = getSessionStorage('cart') || [];

      let item = {
        guid: this.producto.guid,
        name: this.producto.name,
        category: this.producto.category,
        image: this.producto.image,
        price: this.producto.price,
        qty: this.cantidad,
      }

      shoppingCart.push(item);

      saveSessionStorage('cart', shoppingCart)

      window.location.href='/cart'
    }else{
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
