import { Component, inject } from '@angular/core';
import { TodoCreateModel } from '../../../../core/models/todo/todo-create.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../../../core/services/todo-service/todo-service';
import { Router } from '@angular/router';
import { TokenService } from '../../../../core/services/token-service/token-service';

@Component({
  selector: 'app-todo-create',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './todo-create.html',
  styleUrl: './todo-create.css'
})
export class TodoCreate {

newTodoForm : FormGroup;

private readonly fb = inject(FormBuilder);
private readonly todoService = inject(TodoService);
private readonly router = inject(Router);


constructor(){
  this.newTodoForm = this.fb.group({
    title : ['', [Validators.required]],
    description : ['', [Validators.required]]
  })
}

addTodo(){
  if(this.newTodoForm.valid){

    const newTodo : TodoCreateModel = {
      title : this.newTodoForm.value.title,
      description : this.newTodoForm.value.description
    }

    this.todoService.addTodo(newTodo).subscribe({
      next : (response) => {
        this.router.navigate(['/todos']);
      },
      error : (error) => {
        console.error('Error creating todo:', error);
      }
    })
  }
}
}
