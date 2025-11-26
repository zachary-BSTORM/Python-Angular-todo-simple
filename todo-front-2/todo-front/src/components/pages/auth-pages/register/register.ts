import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth-service/auth-service';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

registerForm : FormGroup;

private readonly fb = inject(FormBuilder);
private readonly authService = inject(AuthService);


constructor() {
  this.registerForm = this.fb.group({
    username : ['',[Validators.required]],
    email : ['',[Validators.required]],
    password : ['',[Validators.required]]
  })
}

register(){
  if( this.registerForm.valid){
    
    this.authService.register(this.registerForm.value);
  }
}

}
