import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../../core/services/user-service/user-service';
import { Router } from '@angular/router';
import { UpdateUser } from '../../../../core/models/user/update-user.model';

@Component({
  selector: 'app-user-update',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './user-update.html',
  styleUrl: './user-update.css'
})
export class UserUpdate {

updateInfoForm : FormGroup;

private readonly userService = inject(UserService)
private readonly router = inject(Router);
private readonly fb = inject(FormBuilder)

constructor(){

  this.updateInfoForm = this.fb.group({
    username: ['', [Validators.required]],
    email: ['',[Validators.required]],
  })

this.getUserInfo();
}

getUserInfo(){
  this.userService.getUserDetails().subscribe({
    next: (response) => {
      this.updateInfoForm.patchValue(response)
    },
    error: (error) => {
      console.error('Error fetching user details:', error);
    }
  })
}

updateUserInfo(){
  if(this.updateInfoForm.valid){
    
    const updateInfoUser : UpdateUser = {
      username: this.updateInfoForm.value.username,
      email: this.updateInfoForm.value.email
    }

    this.userService.updateUser(updateInfoUser).subscribe({
      next: (response) => {
        this.router.navigate(['/profile']);
      }
    })
  }
}

}
