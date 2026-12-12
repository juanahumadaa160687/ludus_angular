import {Component, OnInit, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgClass} from '@angular/common';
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

  constructor(private usersService: UsersService, private paymentsService: PaymentService) {
  }

  ngOnInit() {
    this.usersService.getLoggedUser().subscribe({
      next: user => {
        this.usuario.set(user[0])
      }
    })

    this.paymentsService.getPaymentsByUser(this.usuario().id).subscribe({
      next: user => {
        this.pedidos.set(user)
        let data: any[] = [];
        user.forEach(u => {
          data.push({id: u.id, fecha: new Date(u.created_at), valor: this.currency_format.format(u.valor), estado: u.estado})
        })

        let table = new Tabulator("#pedidos-table", {
          data: data, //assign data to table
          autoColumns: false, //create columns from data field names
          layout: "fitColumns",
          responsiveLayout: "collapse",
          addRowPos: "bottom",
          pagination: true,
          paginationSize: 10,
          columns: [
            {title: 'Número de Pedido', field: 'id', hozAlign: 'center', frozen: true},
            {title: 'Fecha', field: 'fecha', hozAlign: 'center', frozen: true},
            {title: 'Total', field: 'valor', hozAlign: 'center', frozen: true},
            {title: 'Estado', field: 'estado', hozAlign:'center', sorter: "string", frozen: true},
          ]
        });
      }
    })
  }

  /*
  * @description función que recibe los datos modificados y si estos son validos, actualiza la página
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
            title: "Éxito.",
            text: "El perfil de usuario ha sido actualizado",
            icon: "success",
            theme: "dark",
            timer: 3000,
          }).then(() => {
            window.location.reload();
          })
        },
        error: err => {
          console.log(err);
          Swal.fire({
            title: "Algo salió mal...",
            text: "No se pudo actualizar la información de usuario, por favor inténtalo más tarde.",
            icon: "error",
            theme: "dark",
            timer: 3000,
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
      icon: "question",
      theme: "dark",
      confirmButtonColor: "danger",
      confirmButtonText: "Sí, eliminar",
      cancelButtonColor: "primary",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        this.usersService.deleteUser(this.usuario().id).subscribe({
          next: () => {
            window.location.href="/home";
          }
        })
      }
    })
  }
}
