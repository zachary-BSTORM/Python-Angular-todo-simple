import { Routes } from '@angular/router';
import { Homepage } from '../components/pages/homepage/homepage';
import { Register } from '../components/pages/auth-pages/register/register';
import { Login } from '../components/pages/auth-pages/login/login';
import { UpdatePasswordComponent } from '../components/pages/auth-pages/update-password-component/update-password-component';
import { UserDetails } from '../components/pages/user-pages/user-details/user-details';
import { UserUpdate } from '../components/pages/user-pages/user-update/user-update';
import { TodoList } from '../components/pages/todo-pages/todo-list/todo-list';
import { TodoCreate } from '../components/pages/todo-pages/todo-create/todo-create';
import { TodoDetails } from '../components/pages/todo-pages/todo-details/todo-details';
import { TodoUpdate } from '../components/pages/todo-pages/todo-update/todo-update';
import { UserListAdmin } from '../components/pages/admin-pages/user-list-admin/user-list-admin';
import { UserUpdateAdmin } from '../components/pages/admin-pages/user-update-admin/user-update-admin';
import { loggedGuard } from '../core/guard/logged/logged-guard';
import { adminGuard } from '../core/guard/admin/admin-guard';

export const routes: Routes = [
    {path : '' , component : Homepage},

    // Auth routes
    {path : 'register' , component : Register},
    {path : 'login' , component : Login  },

    {path : 'update-password' , component : UpdatePasswordComponent , canActivate: [loggedGuard]},// logged

    // User routes
    {path : 'profile' , component : UserDetails , canActivate: [loggedGuard]},// logged
    {path : 'user-update' , component : UserUpdate , canActivate: [loggedGuard]},// logged


    // Todo routes
    {path : 'todos' , component : TodoList , canActivate: [loggedGuard]},// logged
    {path : 'todos/create' , component : TodoCreate , canActivate: [loggedGuard]},// logged
    {path : 'todos/:id' , component : TodoDetails , canActivate: [loggedGuard]},// logged
    {path : 'todos/update/:id' , component : TodoUpdate , canActivate: [loggedGuard]},// logged
 
    // Admin routes
    {path : 'admin' , component : UserListAdmin , canActivate : [adminGuard]},// admin
    {path : 'admin/roles/:id/:role', component : UserUpdateAdmin , canActivate : [adminGuard]}// admin

];
