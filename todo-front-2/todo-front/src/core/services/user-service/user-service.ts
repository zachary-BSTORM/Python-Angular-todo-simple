import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UpdateUser } from '../../models/user/update-user.model';
import { User } from '../../models/user/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  private url = 'http://127.0.0.1:5000/users/';

  private readonly http = inject(HttpClient)

// Admin
  getUsers() {
    return this.http.get<User[]>(this.url);
  }

  updateRole(id:number, role:string) {
    return this.http.put<{message : string}>(`${this.url}adminrole/${id}`, { role : role });
  }

// User
  getUserDetails() {
    return this.http.get<User>(`${this.url}details`);
  }

  updateUser(updateForm :UpdateUser ) {
    return this.http.put<{message : string}>(`${this.url}update`, updateForm);
  }

  deleteUser(id : number) {
    return this.http.delete<{message : string}>(`${this.url}${id}`);
  }
}
