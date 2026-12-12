import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Accesorios } from './accesorios';
import {ActivatedRoute, provideRouter, RouterOutlet} from '@angular/router';

describe('Accesorios', () => {
  let component: Accesorios;
  let fixture: ComponentFixture<Accesorios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accesorios],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Accesorios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {

    expect(component).toBeTruthy();
  });
});
