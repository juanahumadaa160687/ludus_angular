import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Producto } from './producto';
import {ActivatedRoute, RouterOutlet} from '@angular/router';

describe('Producto', () => {
  let component: Producto;
  let fixture: ComponentFixture<Producto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Producto],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: { snapshot: { params: { id: '177b52ee-cdd2-4541-9878-819f4a6f2e9a' } } } },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Producto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {

    component.producto = {
      guid: "177b52ee-cdd2-4541-9878-819f4a6f2e9a",
      name: "Producto Prueba",
      category: "Categoria Prueba",
      description: "Descripción de prueba",
      brand: "Marca de prueba",
      stock: 0,
      price: 20990,
      sale: false,
      discount: 0,
      image: "prueba.webp"
    }

    expect(component).toBeTruthy();
  });
});
