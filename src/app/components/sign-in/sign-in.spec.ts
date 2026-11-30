import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignIn } from './sign-in';
import {ActivatedRoute, provideRouter, RouterOutlet} from '@angular/router';
import {it} from 'vitest';

describe('SignIn', () => {
  let component: SignIn;
  let fixture: ComponentFixture<SignIn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignIn],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignIn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //testear si valida el username cuando esta vacío
  it('should validate username when empty', () => {
    const usernameControl = component.signInForm.get('username');
    usernameControl?.setValue('');
    expect(usernameControl?.valid).toBeFalsy();
  });

  //testear si valida el password cuando esta vacío
  it('should validate password when empty', () => {
    const passwordControl = component.signInForm.get('password');
    passwordControl?.setValue('');
    expect(passwordControl?.valid).toBeFalsy();
  });

  //testear si valida el username cuando tiene valor
  it('should validate username when has value', () => {
    const usernameControl = component.signInForm.get('username');
    usernameControl?.setValue('testuser');
    expect(usernameControl?.valid).toBeTruthy();
  });

  //testear si valida el password cuando tiene valor
  it('should validate password when has value', () => {
    const passwordControl = component.signInForm.get('password');
    passwordControl?.setValue('testpassword');
    expect(passwordControl?.valid).toBeTruthy();
  });

  //testear si valida el formulario cuando tiene valores válidos
  it('should validate form when has valid values', () => {
    component.signInForm.get('username')?.setValue('testuser');
    component.signInForm.get('password')?.setValue('testpassword');
    expect(component.signInForm.valid).toBeTruthy();
  });

  //testear si valida el formulario cuando tiene valores inválidos
  it('should validate form when has invalid values', () => {
    component.signInForm.get('username')?.setValue('');
    component.signInForm.get('password')?.setValue('');
    expect(component.signInForm.valid).toBeFalsy();
  });

});
