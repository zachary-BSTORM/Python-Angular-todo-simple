import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TodoCreateModel } from '../../models/todo/todo-create.model';
import { Todo } from '../../models/todo/todo.model';
import { TodoUpdateModel } from '../../models/todo/todo-update.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  
private url = 'http://127.0.0.1:5000/todos/'


private readonly http = inject(HttpClient)

addTodo(todoForm : TodoCreateModel){
  return this.http.post<Todo>(this.url, todoForm )
}

updateTodo(todoUpdateForm : TodoUpdateModel, id : number){
  return this.http.put<{message : string, todo : Todo}>(`${this.url}${id}`, todoUpdateForm)
}

getTodoDetail(id : number){
  return this.http.get<Todo>(`${this.url}${id}`)
}

getTodos(){
  return this.http.get<Todo[]>(this.url)
}

deleteTodo(id : number){
  return this.http.delete<{message : string}>(`${this.url}${id}`)
}

}
