import {Component, OnInit, signal} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from '@angular/router';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {DatePipe, NgClass} from '@angular/common';
import {futureDate, minAge, noTrailingSpaces, validName, validUsername} from '../../utils/validators';
import {UsersService} from '../../services/users/users-service';
import Swal from 'sweetalert2';
import {Usuarios} from '../../models/Usuarios';
import {PaymentService} from '../../services/payment/payment-service';
import {Pagos} from '../../models/Pagos';
import {TabulatorFull as Tabulator} from 'tabulator-tables';


@Component({
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NgClass,
    RouterLink,
    DatePipe,
  ],
  providers: [UsersService, PaymentService],
  selector: 'app-user-profile',
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile implements OnInit {

  currency_format = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  })

  usuario = signal<Usuarios>({} as Usuarios);
  pedidos = signal<Pagos[]>([]);

  /*
  * @description formulario que recoge la información editable del usuario
  */
  editUserForm = new FormGroup({
    firstName: new FormControl(this.usuario().first_name,[ Validators.required, validName, noTrailingSpaces]),
    lastName: new FormControl(this.usuario().last_name,[ Validators.required, validName, noTrailingSpaces ]),
    birthday: new FormControl(this.usuario().birthday,[ Validators.required, minAge, futureDate]),
    address: new FormControl(this.usuario().address),
    username: new FormControl(this.usuario().username,[ Validators.required, validUsername]),
    email: new FormControl(this.usuario().email,[ Validators.required, Validators.email])
  })

  constructor(private usersService: UsersService, private paymentsService: PaymentService, private router: Router) {
  }

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: user => {
        this.usuario.set(user[0])
        this.editUserForm.controls["firstName"].setValue(user[0].first_name)
        this.editUserForm.controls["lastName"].setValue(user[0].last_name)
        this.editUserForm.controls["birthday"].setValue(user[0].birthday)
        this.editUserForm.controls["address"].setValue(user[0].address)
        this.editUserForm.controls["username"].setValue(user[0].username)
        this.editUserForm.controls["email"].setValue(user[0].email)
      }
    })

    this.paymentsService.getPaymentsByUser(this.usuario().id).subscribe({
      next: user => {
        this.pedidos.set(user)
        let data: any[] = [];
        user.forEach(u => {
          data.push({id: u.id, fecha: `${new Date(u.created_at).getDay()}-${new Date(u.created_at).getMonth()}-${new Date(u.created_at).getFullYear()}`, valor: this.currency_format.format(u.valor), estado: u.estado})
        })

        let table = new Tabulator("#pedidos-table", {
          data: data,
          responsiveLayout: "collapse",
          layout: "fitDataTable",
          addRowPos: "bottom",
          pagination: true,
          paginationSize: 10,
          groupBy: "estado",
          responsiveLayoutCollapseUseFormatters: true,
          responsiveLayoutCollapseStartOpen: true,
          initialSort:[
            {column: "estado", dir: "desc"}
          ],
          columnDefaults:{
            tooltip: true
          },
          columns: [
            {title: 'Número de Pedido', field: 'id', hozAlign: 'center', width: 350, responsive: 0},
            {title: 'Fecha', field: 'fecha', hozAlign: 'center', width: 150},
            {title: 'Total', field: 'valor', hozAlign: 'center', width: 150},
            {title: 'Estado', field: 'estado', hozAlign:'center', sorter: "string", width: 150},
          ]
        });
      }
    })
  }

  /*
  * @description función que recibe los datos modificados y si estos son válidos, actualiza la página
  */
  onSubmit() {
    if (this.editUserForm.valid) {

      const nombre = this.editUserForm.controls['firstName'].value || this.usuario().first_name;
      const apellido = this.editUserForm.controls['lastName'].value || this.usuario().last_name;
      const email = this.editUserForm.controls['email'].value || this.usuario().email;
      const username = this.editUserForm.controls['username'].value || this.usuario().username;
      const birthday = this.editUserForm.controls['birthday'].value || this.usuario().birthday;
      const direccion = this.editUserForm.controls['address'].value || this.usuario().address;
      const updated_at = new Date();

      this.usersService.editUser(this.usuario().id, nombre, apellido, email, username, birthday, direccion, updated_at).subscribe({
        next: ()=> {
          Swal.fire({
            toast: true,
            text: "El perfil de usuario ha sido actualizado",
            icon: "success",
            background: '#252527',
            color: '#f2f1ee',
            timer: 3000,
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
                        ` },
          }).then(() => {
            window.location.reload();
          })
        },
        error: err => {
          console.log(err);
          Swal.fire({
            toast: true,
            text: "No se pudo actualizar la información de usuario, por favor inténtalo más tarde.",
            icon: "error",
            showConfirmButton: false,
            position: "top-end",
            timer: 4000,
            background: '#f2f1ee',
            color: '#4b4b4c',
            showClass: { popup: `
                          animate__animated
                          animate__fadeInUp
                          animate__faster
                        ` },
            hideClass: { popup: `
                          animate__animated
                          animate__fadeOutDown
                          animate__faster
                        ` },
            timerProgressBar: true,
          }).then(() => {
            window.location.reload();
          })
        }
      })
    }
  }

  /*
  * @description función que da de baja al usuario
  */
  deleteClient(){
    Swal.fire({
      title:"¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      background: '#252527',
      color: '#f2f1ee',
      cancelButtonColor: '#c10016',
      confirmButtonColor: "#ff8a1c",
      showClass: { popup: `
                          animate__animated
                          animate__fadeInUp
                          animate__faster
                        ` },
      hideClass: { popup: `
                          animate__animated
                          animate__fadeOutDown
                          animate__faster
                        ` },
    }).then((result) => {
      if (result.isConfirmed) {
        this.usersService.deleteUser(this.usuario().id).subscribe({
          next: () => {
            this.router.navigate(['/home']).then(result => {
              window.location.reload();
            });
          }
        })
      }
    })
  }
}
