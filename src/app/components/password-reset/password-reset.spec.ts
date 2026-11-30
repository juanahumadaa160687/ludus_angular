import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PasswordReset } from './password-reset';
import {ActivatedRoute, provideRouter, RouterOutlet} from '@angular/router';

describe('PasswordReset', () => {
  let component: PasswordReset;
  let fixture: ComponentFixture<PasswordReset>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordReset],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: { snapshot: { params: { id: '177b52ee-cdd2-4541-9878-819f4a6f2e9a' } } } },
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
