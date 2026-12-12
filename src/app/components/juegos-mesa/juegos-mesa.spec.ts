import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegosMesa } from './juegos-mesa';
import {ActivatedRoute, provideRouter, RouterOutlet} from '@angular/router';

describe('JuegosMesa', () => {
  let component: JuegosMesa;
  let fixture: ComponentFixture<JuegosMesa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegosMesa],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(JuegosMesa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {

    expect(component).toBeTruthy();
  });
});
