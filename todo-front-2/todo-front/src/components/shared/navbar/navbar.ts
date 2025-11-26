import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service/auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

usernameSignal = signal<string>('');
isLoggedNavbar = signal<boolean>(false);
isAdminNavbar = signal<boolean>(false);

  private readonly authService = inject(AuthService);

  constructor(){
    this.usernameSignal = this.authService.usernameSignal;
    this.isLoggedNavbar = this.authService.isLogged;
    this.isAdminNavbar = this.authService.isAdmin;
  }

  logout(){
    this.authService.logout();
  }
}
