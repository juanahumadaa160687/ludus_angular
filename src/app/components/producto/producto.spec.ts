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

    expect(component).toBeTruthy();
  });
});
