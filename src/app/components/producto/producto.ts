import { Component } from '@angular/core';
import {ActivatedRoute, RouterLink, RouterOutlet} from '@angular/router';
import {clearSessionStorage, getItem, getSessionStorage, saveItem, saveSessionStorage} from '../../utils/storage';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';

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

  currency_format = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  })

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
    this.cantidadForm.valueChanges.subscribe(change => {
      this.cantidad = change.cantidad || 1
    })
  }

  addToCart(){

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
  }
}
