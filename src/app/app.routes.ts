import { Routes } from '@angular/router';
import {Home} from './components/home/home';
import {NotFound} from './components/not-found/not-found';
import {Tienda} from './components/tienda/tienda';
import {Producto} from './components/producto/producto';
import {SignIn} from './components/sign-in/sign-in';
import {SignUp} from './components/sign-up/sign-up';
import {UserProfile} from './components/user-profile/user-profile';
import {JuegosMesa} from './components/juegos-mesa/juegos-mesa';
import {JuegosCartas} from './components/juegos-cartas/juegos-cartas';
import {JuegosRol} from './components/juegos-rol/juegos-rol';
import {Accesorios} from './components/accesorios/accesorios';
import {PasswordRecovery} from './components/password-recovery/password-recovery';
import {PasswordReset} from './components/password-reset/password-reset';
import {AdminDashboard} from './components/admin-dashboard/admin-dashboard';
import {Cart} from './components/cart/cart';
import {Terminos} from './components/terminos/terminos';
import {Privacidad} from './components/privacidad/privacidad';
import {Envios} from './components/envios/envios';
import {Pagos} from './components/pagos/pagos';

export const routes: Routes = [

  {
    path: '',
    redirectTo: '/home',
    pathMatch: "full"
  },
  {
    path: 'home',
    component: Home,
    title: 'Ludus Arcanus Store'
  },
  {
    path: 'tienda',
    component: Tienda,
    title: 'Ludus Arcanus Store'
  },
  {
    path: 'producto/:id',
    component: Producto,
    title: 'Ludus Arcanus Store'
  },
  {
    path: 'juegos-mesa',
    component: JuegosMesa,
    title: 'Juegos de Mesa'
  },
  {
    path: 'juegos-cartas',
    component: JuegosCartas,
    title: 'Juegos de Cartas'
  },
  {
    path: 'juegos-rol',
    component: JuegosRol,
    title: 'Juegos de Rol'
  },
  {
    path: 'accesorios',
    component: Accesorios,
    title: 'Accesorios'
  },
  {
    path: 'sign-in',
    component: SignIn,
    title: 'Iniciar Sesión'
  },
  {
    path: 'sign-up',
    component: SignUp,
    title: 'Registrarse'
  },
  {
    path: 'cart',
    component: Cart,
    title: 'Carrito de Compras'
  },
  {
    path: 'payment',
    component: Pagos,
    title: 'Pago'
  },
  {
    path: 'profile',
    component: UserProfile,
    title: 'Ludus Arcanus Store'
  },
  {
    path: 'admin',
    component: AdminDashboard,
    title: 'Panel de Administración'
  },
  {
    path: 'password-recovery',
    component: PasswordRecovery,
    title: 'Recuperar Contraseña'
  },
  {
    path: 'reset-password/:user',
    component: PasswordReset,
    title: 'Restablecer Contraseña'
  },
  {
    path: 'terminos-condiciones',
    component: Terminos,
    title: 'Terminos y Condiciones'
  },
  {
    path: 'politica-privacidad',
    component: Privacidad,
    title: 'Política de Privacidad'
  },
  {
    path: 'condiciones-envio',
    component: Envios,
    title: 'Condiciones de Envío'
  },
  {
    path: '**',
    component: NotFound,
    title: 'Error 404 Not Found'
  }
];
