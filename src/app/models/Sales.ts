import {Producto} from './Productos';

export interface Sales {
  id: string;
  month: number;
  year: number;
  total: number;
  productos: Producto[];
}
