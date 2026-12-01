import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegosRol } from './juegos-rol';
import {ActivatedRoute, provideRouter, RouterOutlet} from '@angular/router';

describe('JuegosRol', () => {
  let component: JuegosRol;
  let fixture: ComponentFixture<JuegosRol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegosRol],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(JuegosRol);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {

    component.roleGamesProducts = {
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
