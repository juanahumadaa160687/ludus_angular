import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PasswordReset } from './password-reset';
import {provideRouter, RouterOutlet} from '@angular/router';

describe('PasswordReset', () => {
  let component: PasswordReset;
  let fixture: ComponentFixture<PasswordReset>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordReset],
      providers: [
        {provide: RouterOutlet, useValue: {} },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordReset);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
