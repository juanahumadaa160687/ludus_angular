import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Accesorios } from './accesorios';
import {ActivatedRoute, Router, RouterOutlet} from '@angular/router';

describe('Accesorios', () => {
  let component: Accesorios;
  let fixture: ComponentFixture<Accesorios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accesorios],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
        {provide: Router, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Accesorios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {

    expect(component).toBeTruthy();
  });
});
