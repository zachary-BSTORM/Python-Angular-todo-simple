import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth-service/auth-service';
import { Router } from '@angular/router';
import { UpdatePassword } from '../../../../core/models/auth/update-password.model';

@Component({
  selector: 'app-update-password-component',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './update-password-component.html',
  styleUrl: './update-password-component.css'
})
export class UpdatePasswordComponent {

updatePasswordForm : FormGroup;

private readonly authService = inject(AuthService);
private readonly fb = inject(FormBuilder);
private readonly router = inject(Router);


constructor(){
  this.updatePasswordForm = this.fb.group({
    old_password : ['',[Validators.required]],
    new_password : ['',[Validators.required]]
  })
}

updatePassword(){
  if(this.updatePasswordForm.valid){
    const newPassword : UpdatePassword = {
      old_password : this.updatePasswordForm.value.old_password,
      new_password : this.updatePasswordForm.value.new_password
    }

    this.authService.updatePassword(newPassword).subscribe({
      next : (response) => {
        this.router.navigate(['/']);
      },
      error : (error) => {
        console.error(error);
      }
    })
  }
}



}
