import { Component, inject } from '@angular/core';
import { Todo } from '../../../../core/models/todo/todo.model';
import { TodoService } from '../../../../core/services/todo-service/todo-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-todo-details',
  imports: [],
  templateUrl: './todo-details.html',
  styleUrl: './todo-details.css'
})
export class TodoDetails {

todo : Todo | null = null;
id : number | null = null;

private readonly todoService = inject(TodoService);
private readonly activRoute = inject(ActivatedRoute);
private readonly router = inject(Router)

constructor(){
  this.id = +this.activRoute.snapshot.params['id'];

  this.getTodo();
}

getTodo(){
  if(this.id){
    this.todoService.getTodoDetail(this.id).subscribe({
      next : (response) => {
        this.todo = response;
      },
      error : (error) => {
        console.error(error);
      }
    })
  }
}

navigateToUpdateTodo(){
  if(this.id){
    this.router.navigate(['/todos/update/', this.id]);
  }
}
}
