import { Component, inject } from '@angular/core';
import { Todo } from '../../../../core/models/todo/todo.model';
import { TodoService } from '../../../../core/services/todo-service/todo-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-todo-list',
  imports: [RouterLink],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoList {

  todos: Todo[] = [];

  private readonly todoService = inject(TodoService)
  private readonly router = inject(Router)

constructor() {
  this.getTodos();
}

  getTodos() {
    this.todoService.getTodos().subscribe({
      next: (response) => {
        this.todos = response;
      },
      error: (error) => {
        console.error('Error fetching todos:', error);
      }
    })
  }

  navigateToDetail(id: number) {
    this.router.navigate(['/todos', id]);
  }
}
