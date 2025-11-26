import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../../../core/services/todo-service/todo-service';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoUpdateModel } from '../../../../core/models/todo/todo-update.model';

@Component({
  selector: 'app-todo-update',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './todo-update.html',
  styleUrl: './todo-update.css'
})
export class TodoUpdate {

updateTodoForm : FormGroup;
id : number | null = null;


private readonly fb = inject(FormBuilder);
private readonly todoService = inject(TodoService);
private readonly router = inject(Router);
private readonly activRoute = inject(ActivatedRoute);

constructor(){
  this.updateTodoForm = this.fb.group({
    title : ['',[Validators.required]],
    description : ['', [Validators.required]],
    completed : [false , [Validators.required]]
  })

  this.id = +this.activRoute.snapshot.params['id'];

  this.getTodoDetail();
}

getTodoDetail(){
  if(this.id){
    this.todoService.getTodoDetail(this.id).subscribe({
      next : (response) => {
        this.updateTodoForm.patchValue(response);
      }
    })
  }
}

updateTodo(){
  if(this.id){

    const updateTodo : TodoUpdateModel = {
      title : this.updateTodoForm.value.title,
      description : this.updateTodoForm.value.description,
      completed : this.updateTodoForm.value.completed
    }

    this.todoService.updateTodo(updateTodo , this.id).subscribe({
      next : (response) => {
        this.router.navigate(['/todos']);
      },
      error : (error) => {
        console.error(error);
      }
    })
  }
}

deleteTodo(){
  if(this.id){
    this.todoService.deleteTodo(this.id).subscribe({
      next : (response) => {
        this.router.navigate(['/todos']);
      }
    })
  }
}

}
