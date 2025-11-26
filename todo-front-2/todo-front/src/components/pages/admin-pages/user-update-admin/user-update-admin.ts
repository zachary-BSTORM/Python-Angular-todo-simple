import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../../../core/services/user-service/user-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-update-admin',
  imports: [
    FormsModule
  ],
  templateUrl: './user-update-admin.html',
  styleUrl: './user-update-admin.css'
})
export class UserUpdateAdmin {

  userId: number | null = null;

  role : string | null = null; 


  private readonly activRoute = inject(ActivatedRoute);
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  constructor(){
    this.userId = +this.activRoute.snapshot.params['id'];
    this.role = this.activRoute.snapshot.params['role'];
  }

  updateRole(){
    if(this.userId != null && this.role != null){
      this.userService.updateRole(this.userId,this.role).subscribe({
        next : (response) => {
          this.router.navigate(['/admin']);
        },
        error : (error) => {
          console.error('Error updating role:', error);
        }
      })
    }
  }

}
