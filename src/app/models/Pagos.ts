import {Usuarios} from './Usuarios';

export interface Pagos {
  id: string;
  valor: number;
  metodo_pago: string;
  user_id: string;
  envio: {
    direccion: string;
    comuna: string;
    region: string;
    empresa: string;
    valor: number;
  };
  estado: string;
  created_at: Date;
}
