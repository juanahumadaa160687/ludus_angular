import {Component, OnInit, signal} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from '@angular/router';
import Chart from 'chart.js/auto';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgClass} from '@angular/common';
import {
  hasNoLowerCase,
  hasNoNumber,
  hasNoUpperCase,
  minLengthMaxLength,
  noTrailingSpaces,
  passwordNotMatch,
  validName,
  validUsername
} from '../../utils/validators';
import {Avatar, Style} from '@dicebear/core';
import definition from '@dicebear/styles/pixelbot.json';
import Swal from 'sweetalert2';
import {Usuarios} from '../../models/Usuarios';
import {UsersService} from '../../services/users/users-service';
import {PaymentService} from '../../services/payment/payment-service';
import {ProductsService} from '../../services/products/products-service';
import {SalesService} from '../../services/sales/sales-service';
import {TabulatorFull as Tabulator} from 'tabulator-tables';

@Component({
  imports: [
    RouterOutlet,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    NgClass
  ],
  providers: [UsersService, PaymentService, ProductsService, SalesService],
  selector: 'app-admin-dashboard',
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard implements OnInit {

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

  user = signal<Usuarios>({} as Usuarios);
  ventasMes = signal(0);
  ventasAnnio = signal(0);
  ventasPeriodo = signal<any[]>([])
  juegosMesaMes = signal(0);
  juegosCartasMes = signal(0);
  juegosRolMes = signal(0);
  accesoriosMes = signal(0);
  clientesTotales = signal(0);
  clientesNuevos = signal(0);

  lineChart: any = [];
  pieChart: any = [];

  constructor(private formBuilder: FormBuilder, private usersService: UsersService, private productsService: ProductsService, private salesService: SalesService, private router: Router) {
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

      nombreProducto: ['', [Validators.required]],
      marca: ['', [Validators.required]],
      categoria: ['', [Validators.required]],
      descripcion: ['', [Validators.required]],
      precio: ['', [Validators.required]],
      oferta: ['', [Validators.required]],
      stock: ['', [Validators.required]],
      descuento: ['', [Validators.required]],
      imagen: ['', [Validators.required]],

    })
  }

  ngOnInit() {

    this.usersService.getLoggedUser().subscribe({
      next: user => {
        if(user[0].role !== 'administrador' || !user[0]){
          this.router.navigate(['sign-in']);
        }else {
          this.user.set(user[0])
        }
      }
    })

    /*
     * @description Servicio de ventas que trae las ventas de un determinado mes y del año actual y las guarda en un signal
     * @params Recibe el mes y el año actual, ambos en formato número
     */
    let data: number[] = []
    let d = 0
    for (let i = 0; i < 12; i++) {
      this.salesService.getSalesPerMonthYear(i, new Date().getFullYear()).subscribe({
        next: value => {
          d = value.reduce((a, b) => a + b.total, 0) || 0;
          data.push(d)
        }
      })
    }
    this.ventasPeriodo.set(data)

    this.salesService.getSalesPerMonthYear(new Date().getMonth(), new Date().getFullYear()).subscribe({
      next: data => {
        let total = 0;
        data.forEach(t => {
          total += t.total;
        })
        this.ventasMes.set(total)
      },
      complete: () => {
        this.lineChart = new Chart('total-ventas', {
          type: 'line',
          data: {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
            datasets: [{
              label: 'Monto ($)',
              data: this.ventasPeriodo(),
              borderWidth: 1,
              backgroundColor: 'rgba(255,138,28,0.2)',
              pointBorderColor: 'rgba(255,138,28, 1)',
              tension: 0.3,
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
        })
      }
    })

    this.salesService.getSales().subscribe({
      next: data => {
        let total = 0;
        data.forEach(t => {
          total += t.total
        })
        this.ventasAnnio.set(total);
      }
    })

    this.salesService.getSalesByYear(new Date().getFullYear()).subscribe({
      next: value => {
        let q: any[] = [];

        let total_a = 0;
        let total_b = 0;
        let total_c = 0;
        let total_e = 0;

        value.map(q => q.items.filter(f => f.category === 'juegos-mesa').forEach(r => {
          total_a += r.price * r.quantity;
          this.juegosMesaMes.set(total_a);
        }))
        value.map(q => q.items.filter(f => f.category === 'juegos-cartas').forEach(r => {
          total_b += r.price * r.quantity;
          this.juegosCartasMes.set(total_b);
        }))
        value.map(q => q.items.filter(f => f.category === 'juegos-rol').forEach(r => {
          total_c += r.price * r.quantity;
          this.juegosRolMes.set(total_c);
        }))
        value.map(q => q.items.filter(f => f.category === 'accesorios').forEach(r => {
          total_e += r.price * r.quantity;
          this.accesoriosMes.set(total_e);
        }))
      }
    })

    this.salesService.getSales().subscribe({
      complete: () => {

        this.pieChart = new Chart('ventas-categoria', {
          type: 'pie',
          data: {
            labels: ['Juegos de Mesa', 'Juegos de Cartas', 'Juegos de Rol', 'Accesorios'],
            datasets: [
              {
                label: 'Ventas Anuales',
                data: [this.juegosMesaMes(), this.juegosCartasMes(), this.juegosRolMes(), this.accesoriosMes()],
                backgroundColor: ['rgba(255,188,94,0.2)', 'rgba(125,255,149,0.2)', 'rgba(255,128,128,0.2)', 'rgba(135,209,255,0.2)'],
                borderColor: ['rgba(255,188,94,1)', 'rgba(125,255,149,1)', 'rgba(255,128,128,1)', 'rgba(135,209,255,1)'],
                borderWidth: 1,
                hoverOffset: 4,
              },
            ],
          },
          options: {
            plugins: {
              legend: {
                position: 'bottom',
              }
            }
          }
        })
      }
    })

    this.usersService.getUsers().subscribe({
      next: data => {
        let clientes = data.filter(c => c.role === 'cliente');
        this.clientesTotales.set(clientes.length)

        let nuevos = data.filter(c => c.role === 'cliente' && new Date(c.created_at).getFullYear() === new Date().getFullYear())
        this.clientesNuevos.set(nuevos.length)
      }
    })

    this.productsService.getProducts().subscribe({
      next: data => {

        let datos: any[] = [];

        data.forEach(d => {

          if (d.category === 'juegos-cartas') {
            datos.push({
              id: d.id,
              name: d.name,
              category: 'Juegos de Cartas',
              brand: d.brand,
              stock: d.stock,
              discount: d.discount,
              price: this.currency_format.format(d.price),
            });
          }else if (d.category === 'accesorios') {
            datos.push({
              id: d.id,
              name: d.name,
              category: 'Accesorios',
              brand: d.brand,
              stock: d.stock,
              discount: d.discount,
              price: this.currency_format.format(d.price),
              sales: d.sale
            });
          }else if (d.category === 'juegos-rol') {
            datos.push({
              id: d.id,
              name: d.name,
              category: 'Juegos de Rol',
              brand: d.brand,
              stock: d.stock,
              discount: d.discount,
              price: this.currency_format.format(d.price),
            });
          }else if (d.category === 'juegos-mesa') {
            datos.push({
              id: d.id,
              name: d.name,
              category: 'Juegos de Mesa',
              brand: d.brand,
              stock: d.stock,
              discount: d.discount,
              price: this.currency_format.format(d.price),
            });
          }
        })

        let table = new Tabulator("#productos-table", {
          data: datos,
          autoColumns: false,
          layout: "fitColumns",
          responsiveLayout: "collapse",
          addRowPos: "bottom",
          pagination: true,
          paginationSize: 15,
          groupBy: 'category',
          columns: [
            {title: 'ID', field: 'id', hozAlign: 'center'},
            {title: 'Nombre', field: 'name', hozAlign: 'center'},
            {title: 'Categoría', field: 'category', hozAlign:'center', width: 150},
            {title: 'Marca', field: 'brand', hozAlign: 'center', width: 150},
            {title: 'Stock', field: 'stock', hozAlign: 'center', width: 100},
            {title: 'Descuento', field: 'discount', hozAlign: 'center', width: 120},
            {title: 'Precio', field: 'price', hozAlign:'center', width: 100},
          ]
        });
      }
    })

  }

  /*
  * @description función que permite registrar un nuevo administrador
  */
  onSubmit(){

    let style = new Style(definition);
    let avatar = new Avatar(style, {
      "tags": [
        "animation"
      ],
      "seed": Math.random().toString(36).substring(2, 15)
    });
    let user_avatar = avatar.toDataUri()

    let id = crypto.randomUUID()

    let newAdmin = {
      id: id,
      first_name: this.adminSignUpForm.value.firstName,
      last_name: this.adminSignUpForm.value.lastName,
      birthday: '',
      address: '',
      email: this.adminSignUpForm.value.email,
      username: this.adminSignUpForm.value.username,
      password: this.adminSignUpForm.value.password,
      role: 'administrador',
      image: user_avatar,
      is_logged: false,
      created_at: new Date(),
      updated_at: new Date(),
      logged_at: new Date(),
    }

    if (this.adminSignUpForm.valid) {

      this.usersService.createUser(newAdmin).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            text: 'Administrador registrado exitosamente',
            toast: true,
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
        },
        error: error => {
          console.log(error)
          Swal.fire({
            icon: 'error',
            text: "No se pudo registrar al nuevo administrador. Intenta nuevamente",
            toast: true,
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
  }

  /*
  * @description función que permite registrar un nuevo producto
  */
  onProductSubmit() {

    let id = crypto.randomUUID()

    let newProducto = {
      id: id,
      name: this.productForm.value.nombreProducto,
      category: this.productForm.value.categoria,
      description: this.productForm.value.descripcion,
      brand: this.productForm.value.marca,
      stock: this.productForm.value.stock,
      price: this.productForm.value.precio,
      sale: false,
      discount: this.productForm.value.descuento,
      image: this.productForm.value.imagen,
    }

    this.productsService.createProduct(newProducto).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          text: 'Producto registrado exitosamente',
          toast: true,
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
        }).then(() => {
          window.location.reload()
        })
      }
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

    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción no se puede revertir',
      icon: "warning",
      background: '#252527',
      color: '#f2f1ee',
      cancelButtonColor: '#c10016',
      confirmButtonColor: "#ff8a1c",
      confirmButtonText: 'Si, Eliminar',
      cancelButtonText: 'Cancelar',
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
        this.usersService.deleteUser(this.user().id).subscribe({
          next: () => {
            this.router.navigate(['/home'])
          }
        })
      }
    })
  }
}
