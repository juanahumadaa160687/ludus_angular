import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignUp } from './sign-up';
import {provideRouter, RouterOutlet} from '@angular/router';

describe('SignUp', () => {
  let component: SignUp;
  let fixture: ComponentFixture<SignUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUp],
      providers: [
        {provide: RouterOutlet, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //testear si valida el nombre cuando el campo está vacío
  it('should validate firstName when empty', () => {
    const firstNameControl = component.signUpForm.get('firstName');
    firstNameControl?.setValue('');
    expect(firstNameControl?.valid).toBeFalsy();
    expect(firstNameControl?.hasError('required')).toBeTruthy();
  });

  //testear si valida el nombre cuando se ingresa solo espacios
  it('should validate firstName when only spaces', () => {
    const firstNameControl = component.signUpForm.get('firstName');
    firstNameControl?.setValue('   ');
    expect(firstNameControl?.valid).toBeFalsy();
    expect(firstNameControl?.hasError('noTrailingSpaces')).toBeTruthy();
  });

  //testear si valida el nombre cuando se ingresa un dígito o un carácter especial
  it('should validate firstName when contains digit or special character', () => {
    const firstNameControl = component.signUpForm.get('firstName');
    firstNameControl?.setValue('John1');
    expect(firstNameControl?.valid).toBeFalsy();
    expect(firstNameControl?.hasError('validName')).toBeTruthy();

    firstNameControl?.setValue('John@');
    expect(firstNameControl?.valid).toBeFalsy();
    expect(firstNameControl?.hasError('validName')).toBeTruthy();
  });

  //testear si valida el nombre cuando se ingresa un nombre válido
  it('should validate firstName when valid', () => {
    const firstNameControl = component.signUpForm.get('firstName');
    firstNameControl?.setValue('John');
    expect(firstNameControl?.valid).toBeTruthy();
  });

  //testear si valida el apellido cuando el campo está vacío
  it('should validate lastName when empty', () => {
    const lastNameControl = component.signUpForm.get('lastName');
    lastNameControl?.setValue('');
    expect(lastNameControl?.valid).toBeFalsy();
    expect(lastNameControl?.hasError('required')).toBeTruthy();
  });

  //testear si valida el apellido cuando se ingresa solo espacios
  it('should validate lastName when only spaces', () => {
    const lastNameControl = component.signUpForm.get('lastName');
    lastNameControl?.setValue('   ');
    expect(lastNameControl?.valid).toBeFalsy();
    expect(lastNameControl?.hasError('noTrailingSpaces')).toBeTruthy();
  });

  //testear si valida el apellido cuando se ingresa un dígito o un carácter especial
  it('should validate lastName when contains digit or special character', () => {
    const lastNameControl = component.signUpForm.get('lastName');
    lastNameControl?.setValue('Doe1');
    expect(lastNameControl?.valid).toBeFalsy();
    expect(lastNameControl?.hasError('validName')).toBeTruthy();

    lastNameControl?.setValue('Doe@');
    expect(lastNameControl?.valid).toBeFalsy();
    expect(lastNameControl?.hasError('validName')).toBeTruthy();
  });

  //testear si valida el apellido cuando se ingresa un apellido válido
  it('should validate lastName when valid', () => {
    const lastNameControl = component.signUpForm.get('lastName');
    lastNameControl?.setValue('Doe');
    expect(lastNameControl?.valid).toBeTruthy();
  });

  //testear si valida la fecha de nacimiento cuando el campo está vacío
  it('should validate birthday when empty', () => {
    const birthdayControl = component.signUpForm.get('birthday');
    birthdayControl?.setValue('');
    expect(birthdayControl?.valid).toBeFalsy();
    expect(birthdayControl?.hasError('required')).toBeTruthy();
  });

  //testear si valida la fecha de nacimiento cuando se ingresa una fecha futura
  it('should validate birthday when future date', () => {
    const birthdayControl = component.signUpForm.get('birthday');
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() + 1);
    birthdayControl?.setValue(futureDate.toISOString().split('T')[0]);
    expect(birthdayControl?.valid).toBeFalsy();
    expect(birthdayControl?.hasError('futureDate')).toBeTruthy();
  });

  //testear si valida la fecha de nacimiento cuando se ingresa una fecha que no cumple con la edad mínima
  it('should validate birthday when under minimum age', () => {
    const birthdayControl = component.signUpForm.get('birthday');
    const underageDate = new Date();
    underageDate.setFullYear(underageDate.getFullYear() - 10); // 10 años, menor que la edad mínima de 13 años
    birthdayControl?.setValue(underageDate.toISOString().split('T')[0]);
    expect(birthdayControl?.valid).toBeFalsy();
    expect(birthdayControl?.hasError('minAge')).toBeTruthy();
  });

  //testear si valida la fecha de nacimiento cuando se ingresa una fecha válida
  it('should validate birthday when valid', () => {
    const birthdayControl = component.signUpForm.get('birthday');
    const validDate = new Date();
    validDate.setFullYear(validDate.getFullYear() - 20); // 20 años
    birthdayControl?.setValue(validDate.toISOString().split('T')[0]);
    expect(birthdayControl?.valid).toBeTruthy();
  });

  //testear si valida el correo electrónico cuando el campo está vacío
  it('should validate email when empty', () => {
    const emailControl = component.signUpForm.get('email');
    emailControl?.setValue('');
    expect(emailControl?.valid).toBeFalsy();
    expect(emailControl?.hasError('required')).toBeTruthy();
  });

  //testear si valida el correo electrónico cuando se ingresa un correo inválido
  it('should validate email when invalid', () => {
    const emailControl = component.signUpForm.get('email');
    emailControl?.setValue('invalid-email');
    expect(emailControl?.valid).toBeFalsy();
    expect(emailControl?.hasError('email')).toBeTruthy();
  });

  //testear si valida el correo electrónico cuando se ingresa un correo válido
  it('should validate email when valid', () => {
    const emailControl = component.signUpForm.get('email');
    emailControl?.setValue('valid-email@example.com');
    expect(emailControl?.valid).toBeTruthy();
  });

  //testear si valida el nombre de usuario cuando el campo está vacío
  it('should validate username when empty', () => {
    const usernameControl = component.signUpForm.get('username');
    usernameControl?.setValue('');
    expect(usernameControl?.valid).toBeFalsy();
    expect(usernameControl?.hasError('required')).toBeTruthy();
  });

  //testear si valida el nombre de usuario cuando se ingresa un nombre de usuario inválido
  it('should validate username when invalid', () => {
    const usernameControl = component.signUpForm.get('username');
    usernameControl?.setValue('invalid-username!');
    expect(usernameControl?.valid).toBeFalsy();
    expect(usernameControl?.hasError('validUsername')).toBeTruthy();
  });

  //testear si valida el nombre de usuario cuando se ingresa un nombre de usuario válido
  it('should validate username when valid', () => {
    const usernameControl = component.signUpForm.get('username');
    usernameControl?.setValue('valid_username');
    expect(usernameControl?.valid).toBeTruthy();
  });

  //testear si valida la contraseña cuando el campo está vacío
  it('should validate password when empty', () => {
    const passwordControl = component.signUpForm.get('password');
    passwordControl?.setValue('');
    expect(passwordControl?.valid).toBeFalsy();
    expect(passwordControl?.hasError('required')).toBeTruthy();
  });

  //testear si valida la contraseña cuando se ingresa una contraseña que no tiene una letra mayúscula
  it('should validate password when no uppercase letter', () => {
    const passwordControl = component.signUpForm.get('password');
    passwordControl?.setValue('password1');
    expect(passwordControl?.valid).toBeFalsy();
    expect(passwordControl?.hasError('hasNoUpperCase')).toBeTruthy();
  });

  //testear si valida la contraseña cuando se ingresa una contraseña que no tiene una letra minúscula
  it('should validate password when no lowercase letter', () => {
    const passwordControl = component.signUpForm.get('password');
    passwordControl?.setValue('PASSWORD1');
    expect(passwordControl?.valid).toBeFalsy();
    expect(passwordControl?.hasError('hasNoLowerCase')).toBeTruthy();
  });

  //testear si valida la contraseña cuando se ingresa una contraseña que no tiene un número
  it('should validate password when no number', () => {
    const passwordControl = component.signUpForm.get('password');
    passwordControl?.setValue('Password');
    expect(passwordControl?.valid).toBeFalsy();
    expect(passwordControl?.hasError('hasNoNumber')).toBeTruthy();
  });

  //testear si valida la contraseña cuando se ingresa una contraseña que no cumple con la longitud mínima y máxima
  it('should validate password when not within min and max length', () => {
    const passwordControl = component.signUpForm.get('password');
    passwordControl?.setValue('P1a'); // less than 6 characters
    expect(passwordControl?.valid).toBeFalsy();
    expect(passwordControl?.hasError('minLengthMaxLength')).toBeTruthy();

    passwordControl?.setValue('P1asswordThatIsWayTooLong');
    expect(passwordControl?.valid).toBeFalsy();
    expect(passwordControl?.hasError('minLengthMaxLength')).toBeTruthy();
  });

  //testear si valida la contraseña cuando se ingresa una contraseña válida
  it('should validate password when valid', () => {
    const passwordControl = component.signUpForm.get('password');
    passwordControl?.setValue('Password1');
    expect(passwordControl?.valid).toBeTruthy();
  });

  //testear si valida la confirmación de contraseña cuando el campo está vacío
  it('should validate confirmPassword when empty', () => {
    const confirmPasswordControl = component.signUpForm.get('confirmPassword');
    confirmPasswordControl?.setValue('');
    expect(confirmPasswordControl?.valid).toBeFalsy();
    expect(confirmPasswordControl?.hasError('required')).toBeTruthy();
  });

  //testear si valida la confirmación de contraseña cuando no coincide con la contraseña
  it('should validate confirmPassword when does not match password', () => {
    const passwordControl = component.signUpForm.get('password');
    const confirmPasswordControl = component.signUpForm.get('confirmPassword');
    passwordControl?.setValue('Password1');
    confirmPasswordControl?.setValue('Password2');
    expect(confirmPasswordControl?.valid).toBeFalsy();
    expect(confirmPasswordControl?.hasError('passwordNotMatch')).toBeTruthy();
  });

  //testear si valida la confirmación de contraseña cuando coincide con la contraseña
  it('should validate confirmPassword when matches password', () => {
    const passwordControl = component.signUpForm.get('password');
    const confirmPasswordControl = component.signUpForm.get('confirmPassword');
    passwordControl?.setValue('Password1');
    confirmPasswordControl?.setValue('Password1');
    expect(confirmPasswordControl?.valid).toBeTruthy();
  });

  //testear si el formulario es válido cuando todos los campos son válidos
  it('should validate form when all fields are valid', () => {
    component.signUpForm.get('firstName')?.setValue('John');
    component.signUpForm.get('lastName')?.setValue('Doe');
    const validDate = new Date();
    validDate.setFullYear(validDate.getFullYear() - 20); // 20 años
    component.signUpForm.get('birthday')?.setValue(validDate.toISOString().split('T')[0]);
    component.signUpForm.get('username')?.setValue('valid_username');
    component.signUpForm.get('email')?.setValue('john.doe@example.com');
    component.signUpForm.get('password')?.setValue('Password1');
    component.signUpForm.get('confirmPassword')?.setValue('Password1');

    expect(component.signUpForm.valid).toBeTruthy();
  });

  //testear si el formulario es inválido cuando al menos un campo es inválido
  it('should validate form when at least one field is invalid', () => {
    component.signUpForm.get('firstName')?.setValue('John');
    component.signUpForm.get('lastName')?.setValue('Doe');
    const validDate = new Date();
    validDate.setFullYear(validDate.getFullYear() - 20); // 20 años
    component.signUpForm.get('birthday')?.setValue(validDate.toISOString().split('T')[0]);
    component.signUpForm.get('username')?.setValue('valid_username');
    component.signUpForm.get('email')?.setValue('john.doe@example.com');
    component.signUpForm.get('password')?.setValue('Password1');
    component.signUpForm.get('confirmPassword')?.setValue('Password2'); // passwords no coinciden

    expect(component.signUpForm.valid).toBeFalsy();
  });

});
