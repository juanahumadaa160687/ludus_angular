import {Producto} from './Productos';


export interface ShoppingCart {
  id: string;
  items: [
    {
      producto: Producto,
      quantity: number
    }
  ];
  created_at: string;
  updated_at: string;
}
