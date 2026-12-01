import { Component } from '@angular/core';
import {ActivatedRoute, Router, RouterLink, RouterOutlet} from '@angular/router';
import {clearSessionStorage, getItem, getSessionStorage, saveItem} from '../../utils/storage';
import Chart from 'chart.js/auto';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgClass} from '@angular/common';
import {
  futureDate, hasNoLowerCase, hasNoNumber, hasNoUpperCase,
  minAge,
  minLengthMaxLength,
  noTrailingSpaces, passwordNotMatch,
  validName,
  validUsername
} from '../../utils/validators';
import {Avatar, Style} from '@dicebear/core';
import definition from '@dicebear/styles/pixelbot.json';
import Swal from 'sweetalert2';

@Component({
  imports: [
    RouterOutlet,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    NgClass
  ],
  selector: 'app-admin-dashboard',
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {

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
  * @description permite el cambio a formato k
  * @param recibe como parámetro una variable de tipo number
  * @returns regresa un elemento con formato k (1.000 a 1k)
  */
  formatter = new Intl.NumberFormat("es-CL", {
    notation: "compact",
    maximumFractionDigits: 1,
  });

  adminSignUpForm!: FormGroup;

  productForm!: FormGroup;

  admin = getSessionStorage('usuario') || {};

  lineChart: any = [];

  barChart: any = [];

  productos = getItem('productos') || [];

  constructor(private routerOutlet: RouterOutlet, private formBuilder: FormBuilder, private router: Router) {
    this.adminSignUpForm = formBuilder.group({
      firstName: ['', {
        validators: [
          Validators.required,
          noTrailingSpaces(),
          validName()
        ],
      }],

      lastName: ['', {
        validators: [
          Validators.required,
          noTrailingSpaces(),
          validName()
        ],
      }],

      email: ['', {
        validators: [
          Validators.required,
          Validators.email
        ],
      }],

      username: ['', {
        validators: [
          Validators.required,
          validUsername()
        ]
      }],

      password: ['', {
        validators: [
          Validators.required,
          minLengthMaxLength(6, 18),
          hasNoUpperCase(),
          hasNoLowerCase(),
          hasNoNumber(),
        ],
      }],

      confirmPassword: ['', {
        validators: [
          Validators.required,
          passwordNotMatch()
        ],
      }]
    })

    this.productForm = this.formBuilder.group({

      nombreProducto: [''],
      marca:[''],
      categoria: [''],
      descripcion: [''],
      precio: [''],
      oferta: [''],
      stock: [''],
      descuento: [''],
      imagen: ['']

    })
  }

  ngOnInit() {

    /*
    * @description creación de un gráfico de línea
    */
    this.lineChart = new Chart('total-ventas', {
      type: 'line',
      data: {
        labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
        datasets: [{
          label: 'Ventas',
          data: [100, 200, 300, 600, 300, 400],
          borderWidth: 1,
          backgroundColor: 'rgba(255,138,28,0.2',
          pointBorderColor: 'rgba(255,138,28, 1)',
          tension: 0,
          fill: true,
          borderColor: 'rgba(255,138,28,1)',
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          }
        }
      }
    });

    /*
    * @description creación de un gráfico de barra
    */
    this.barChart = new Chart('ventas-categoria', {
      type: 'bar',
      data:{
        labels: ['Enero', 'Febrero', 'Marzo'],
        datasets: [
          {
            label: 'Juegos de Mesa',
            data: [100, 200, 500],
            backgroundColor: 'rgba(255,188,94,0.2)',
            borderColor: 'rgba(255,188,94,1)',
            borderWidth: 1
          },
          {
            label: 'Juegos de Cartas',
            data: [200, 400, 100],
            backgroundColor: 'rgba(125,255,149,0.2)',
            borderColor: 'rgba(125,255,149,1)',
            borderWidth: 1
          },
          {
            label: 'Juegos de Rol',
            data: [250, 100, 400],
            backgroundColor: 'rgba(255,128,128,0.2)',
            borderColor: 'rgba(255,128,128,1)',
            borderWidth: 1
          },
          {
            label: 'Accesorios',
            data: [400, 500, 200],
            backgroundColor: 'rgba(135,209,255,0.2)',
            borderColor: 'rgba(135,209,255,1)',
            borderWidth: 1
          }
        ]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          }
        }
      }
    })
  }

  /*
  * @description función que permite registrar un nuevo administrador
  */
  onSubmit(){

    let usuarios = getItem('usuarios') || [];

    let style = new Style(definition);
    let avatar = new Avatar(style, {
      "tags": [
        "animation"
      ],
      "seed": Math.random().toString(36).substring(2, 15)
    });
    let user_avatar = avatar.toDataUri()

    let guid = crypto.randomUUID()

    let newAdmin = {
      guid: guid,
      first_name: this.adminSignUpForm.value.firstName,
      last_name: this.adminSignUpForm.value.lastName,
      email: this.adminSignUpForm.value.email,
      username: this.adminSignUpForm.value.username,
      password: this.adminSignUpForm.value.password,
      role: 'administrador',
      fecha_registro: new Date(),
      avatar_img: user_avatar,
    }

    if (this.adminSignUpForm.valid) {
      usuarios.push(newAdmin)

      saveItem('usuarios', usuarios)

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: 'Administrador registrado exitosamente',
        timer: 3000,
        theme: 'dark'
      })
    }
  }

  /*
  * @description función que permite registrar un nuevo producto
  */
  onProductSubmit() {

    let guid = crypto.randomUUID()

    let sale: boolean;

    sale = this.productForm.value.oferta === 'true';

    let newProducto = {
      guid: guid,
      name: this.productForm.value.nombreProducto,
      category: this.productForm.value.categoria,
      description: this.productForm.value.descripcion,
      brand: this.productForm.value.marca,
      stock: this.productForm.value.stock,
      price: this.productForm.value.precio,
      sale: sale,
      discount: this.productForm.value.descuento,
      image: this.productForm.value.imagen,
    }

    let productos = getItem('productos') || [];

    productos.push(newProducto)

    saveItem('productos', productos)

    Swal.fire({
      icon: 'success',
      title: 'Éxito',
      text: 'Producto registrado exitosamente',
      timer: 3000,
      theme: 'dark'
    })
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearAdminForm(){
    this.adminSignUpForm.reset();
  }

  /*
  * @description función que permite limpiar el formulario
  */
  clearProductForm(){
    this.productForm.reset();
  }

  /*
  * @description función que permite borrar un administrador
  */
  deleteAdmin(){

    let usuarios = getItem('usuarios')

    let index = usuarios.findIndex((u: any) => u.guid === this.admin.guid)

    usuarios.splice(index, 1)

    clearSessionStorage()

    window.location.href = '/home';
  }
}
