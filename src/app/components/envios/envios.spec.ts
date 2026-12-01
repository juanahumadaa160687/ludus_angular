import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Envios } from './envios';
import {ActivatedRoute, RouterOutlet} from '@angular/router';

describe('Envios', () => {
  let component: Envios;
  let fixture: ComponentFixture<Envios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Envios],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Envios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
