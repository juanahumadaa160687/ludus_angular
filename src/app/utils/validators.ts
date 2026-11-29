import {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';

export function passwordNotMatch(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.root.get('password')?.value;
    const confirmPassword = control.root.get('confirmPassword')?.value;
    return password !== confirmPassword ? {passwordNotMatch: true} : null;
  }
}

export function hasNoUpperCase(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.value;
    const regex = /[A-Z]/;
    return !regex.test(password) ? {hasNoUpperCase: true} : null;
  }
}

export function hasNoLowerCase(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.value;
    const regex = /[a-z]/;
    return !regex.test(password) ? {hasNoLowerCase: true} : null;
  }
}

export function hasNoNumber(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.value;
    const regex = /[0-9]/;
    return !regex.test(password) ? {hasNoNumber: true} : null;
  }
}

export function futureDate(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const date = new Date(control.value);
    const today = new Date();
    return date > today ? {futureDate: true} : null;
  }
}

export function minLengthMaxLength(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    return value.length < min || value.length > max ? {minLengthMaxLength: true} : null;
  }
}

export function minAge(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const date = new Date(control.value);
    const today = new Date();
    const years = today.getFullYear() - date.getFullYear();
    const months = today.getMonth() - date.getMonth();
    const days = today.getDate() - date.getDate();
    return years < 13 || (years === 13 && months < 0) || (years === 13 && months === 0 && days < 0) ? {minAge: true} : null;
  }
}

export function validName(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const name = control.value;
    const regex = /^[a-zA-Z\s]+$/;
    return !regex.test(name) ? {validName: true} : null;
  }
}

export function validUsername(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const username = control.value;
    //permite el uso de letras, números y guiones bajos, pero no permite espacios ni caracteres especiales
    const regex = /^[a-zA-Z0-9_]+$/;
    return !regex.test(username) ? {validUsername: true} : null;
  }
}

export function noTrailingSpaces(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    return typeof value === 'string' && value.length > 0 && value.trim().length === 0 ? {noTrailingSpaces: true} : null;
  }
}
