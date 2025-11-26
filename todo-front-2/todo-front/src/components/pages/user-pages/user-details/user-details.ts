import { Component, inject } from '@angular/core';
import { User } from '../../../../core/models/user/user.model';
import { UserService } from '../../../../core/services/user-service/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css'
})
export class UserDetails {

  user : User | null = null;

  private readonly userService = inject(UserService);
  private readonly router = inject(Router);


  constructor() {
    this.getUserDetails();
  }

  getUserDetails() {
    this.userService.getUserDetails().subscribe({
      next:(response) => {
        this.user = response;
      },
      error:(error) => {
        console.error('Error fetching user details:', error);
      }
    })
  }


  navigateToUpdateUser() {
    this.router.navigate(['/user-update']);
  }
}
