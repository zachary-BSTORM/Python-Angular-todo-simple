import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth-service/auth-service';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

loginForm : FormGroup;

private readonly authService = inject(AuthService);
private readonly fb = inject(FormBuilder);

constructor(){
  this.loginForm = this.fb.group({
    email : [''],
    password : ['']
  })
}

login(){
  if(this.loginForm.valid){
    this.authService.login(this.loginForm.value)
  }
}


  }
