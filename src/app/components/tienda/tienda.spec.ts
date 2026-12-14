import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tienda } from './tienda';
import {ActivatedRoute, RouterOutlet } from '@angular/router';

describe('Tienda', () => {
  let component: Tienda;
  let fixture: ComponentFixture<Tienda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tienda],
      providers: [
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Tienda);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
