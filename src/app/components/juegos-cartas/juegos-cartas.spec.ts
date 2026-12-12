import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegosCartas } from './juegos-cartas';
import {ActivatedRoute, provideRouter, RouterOutlet} from '@angular/router';

describe('JuegosCartas', () => {
  let component: JuegosCartas;
  let fixture: ComponentFixture<JuegosCartas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegosCartas],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(JuegosCartas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {

    expect(component).toBeTruthy();
  });
});
