import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfile } from './user-profile';
import {ActivatedRoute, RouterOutlet} from '@angular/router';
import {UsersService} from '../../services/users/users-service';
import {Usuarios} from '../../models/Usuarios';


describe('UserProfile', () => {
  let component: UserProfile;
  let fixture: ComponentFixture<UserProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfile],
      providers: [
        {provide: RouterOutlet, useValue: {} },
        {provide: ActivatedRoute, useValue: {} }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {

    let user: Usuarios[] = [{
      id: "de6a8a5e-b9cc-43a9-be45-6068b88c1508",
      first_name: "Norri",
      last_name: "Clac",
      birthday: "31/03/1969",
      address: "69746 Vahlen Road",
      username: "nclac2",
      email: "nclac2@t-online.de",
      password: "mJ3{ZPGs,=",
      role: "cliente",
      image: "https://api.dicebear.com/10.x/pixelbot/svg?tags=animation&seed=de6a8a5e",
      is_logged: true,
      created_at: new Date("2026-11-10T12:44:37.357Z"),
      updated_at: new Date("2026-11-10T12:44:37.357Z"),
      logged_at: new Date("2026-11-10T12:44:37.357Z")
    }]

    component.usuario.set(user[0])

    console.log('data:', component.usuario().first_name)

    expect(component).toBeTruthy();
  });
});
