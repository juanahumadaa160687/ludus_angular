import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PasswordRecovery } from './password-recovery';
import {ActivatedRoute, provideRouter, RouterOutlet} from '@angular/router';

describe('PasswordRecovery', () => {
  let component: PasswordRecovery;
  let fixture: ComponentFixture<PasswordRecovery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordRecovery],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordRecovery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
