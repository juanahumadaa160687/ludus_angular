import {Producto} from './Productos';


export interface ShoppingCart {
  id: string;
  items: [
    {
      producto: Producto,
      quantity: number
    }
  ];
  created_at: Date;
  updated_at: Date;
}
