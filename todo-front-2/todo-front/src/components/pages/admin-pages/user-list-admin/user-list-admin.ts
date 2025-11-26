import { Component, inject } from '@angular/core';
import { User } from '../../../../core/models/user/user.model';
import { UserService } from '../../../../core/services/user-service/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list-admin',
  imports: [],
  templateUrl: './user-list-admin.html',
  styleUrl: './user-list-admin.css'
})
export class UserListAdmin {

  users : User[] = [];

  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  constructor() {
    this.getUsers();
  }

  getUsers(){
    this.userService.getUsers().subscribe({
      next: (response) => {
        this.users = response;
      },
      error: (error) => {
        console.error('Error fetching users:', error);
      }
    })
  }

  deleteUser(id : number){
    this.userService.deleteUser(id).subscribe({
      next : (response) => {
        this.router.navigate(['/admin']);
        this.getUsers();
      },
      error : (error) => {
        console.error('Error deleting user:', error);
      }
    })
  }

  navigateToUpdateUser(id : number,role:string){
    this.router.navigate([`/admin/roles/`,id,role]);
  }
}
