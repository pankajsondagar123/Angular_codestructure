/**
 * COMPONENT: TodoListComponent
 * View - Displays todo list and handles user interactions
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { TodoService } from '../../shared/services/todo.service';
import { TodoItem } from '../../shared/models/todo.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos$: Observable<TodoItem[]>;
  newTodoTitle = '';
  newTodoDescription = '';
  completedCount = 0;
  pendingCount = 0;

  constructor(private todoService: TodoService) {
    this.todos$ = this.todoService.getTodos();
  }

  ngOnInit(): void {
    this.updateCounts();
    this.todos$.subscribe(() => this.updateCounts());
  }

  /**
   * Add new todo from form input
   */
  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo({
        title: this.newTodoTitle,
        description: this.newTodoDescription,
        completed: false
      });
      this.newTodoTitle = '';
      this.newTodoDescription = '';
    }
  }

  /**
   * Toggle todo completion status
   */
  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  /**
   * Delete todo
   */
  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  /**
   * Update counts of completed and pending todos
   */
  private updateCounts(): void {
    this.completedCount = this.todoService.getCompletedCount();
    this.pendingCount = this.todoService.getPendingCount();
  }
}
