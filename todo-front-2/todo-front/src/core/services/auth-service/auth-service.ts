import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { RegisterForm } from '../../models/auth/registerForm.model';
import { LoginForm } from '../../models/auth/loginForm.model';
import { Router } from '@angular/router';
import { UpdatePassword } from '../../models/auth/update-password.model';
import { TokenService } from '../token-service/token-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private url = 'http://127.0.0.1:5000/users/';

  isLogged = signal(false);
  isAdmin = signal(false);
  usernameSignal = signal<string>('');

  private readonly http = inject(HttpClient);
  private router = inject(Router);
  private readonly tokenService = inject(TokenService);

  constructor() {
    if(localStorage.getItem('token')){
      this.isLogged.set(true);
    }

    if(localStorage.getItem('username')){
      this.usernameSignal.set(localStorage.getItem('username')!);
    }

    if(this.tokenService.getRole() === 'admin'){
      this.isAdmin.set(true);
    }
    
   }

 register(registerForm : RegisterForm){
  
    this.http.post<{token : string,username : string}>(this.url, registerForm).subscribe({
      next : (response) => {
        console.log(response);
        
      localStorage.setItem('token', response.token);
      localStorage.setItem('username', response.username);
      this.usernameSignal.set(response.username);
      if(response.token){
        this.isLogged.set(true);
        this.router.navigate(['/']);
      }
      },
      error : (error) => {
        console.error(error);
      }
    })
 }

  login(loginForm : LoginForm){
    this.http.post<{token : string, username : string}>(`${this.url}login`, loginForm).subscribe({
      next : (response ) => {

      localStorage.setItem('token', response.token);
      localStorage.setItem('username', response.username);
      this.usernameSignal.set(response.username);

      if(response.token){
        this.isLogged.set(true);
      
        if (this.tokenService.getRole() === 'admin') {
          this.isAdmin.set(true);
        }

        this.router.navigate(['/']);
      }
      },
      error : (error) => {
        console.error(error);
      }
    })
  }

  updatePassword(updatePasswordForm : UpdatePassword){
  return this.http.put<{message : string}>(`${this.url}password`, updatePasswordForm);
  }

  logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('username');

    this.isLogged.set(false);
    this.isAdmin.set(false);

    this.usernameSignal.set('');
    this.router.navigate(['/']);
  }
}
