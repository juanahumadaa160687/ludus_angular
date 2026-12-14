import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminDashboard } from './admin-dashboard';
import {ActivatedRoute, Router, RouterOutlet} from '@angular/router';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';
import {signal} from '@angular/core';

describe('AdminDashboard', () => {
  let component: AdminDashboard;
  let fixture: ComponentFixture<AdminDashboard>;

  const mockUsuario: Usuarios = {
    "id": "e44e2ed9-df4b-427a-9620-aa3caa2e1b0c",
    "first_name": "Clayborne",
    "last_name": "Kinghorne",
    "birthday": "22/09/1999",
    "address": "2988 Melvin Way",
    "username": "ckinghorne0",
    "email": "ckinghorne0@wired.com",
    "password": "iH8+W@~7wD",
    "role": "administrador",
    "image": "https://api.dicebear.com/10.x/pixelbot/svg?tags=animation&seed=e44e2ed9",
    "is_logged": true,
    "created_at": new Date("2026-11-10T12:44:37.357Z"),
    "updated_at": new Date("2026-11-10T12:44:37.357Z"),
    "logged_at": new Date("2026-11-10T12:44:37.357Z")
  }

  const userServiceMock = {
    currentUser$: signal(mockUsuario),
    getLoggedUser: () => mockUsuario
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminDashboard],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} },
        {provide: UsersService, useValue: userServiceMock},
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
