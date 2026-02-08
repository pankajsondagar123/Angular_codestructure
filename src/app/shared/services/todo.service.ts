/**
 * SERVICE: TodoService
 * ViewModel for Todo management - handles business logic and state management
 */
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TodoItem } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos$ = new BehaviorSubject<TodoItem[]>([]);
  private readonly todosList: TodoItem[] = [
    {
      id: 1,
      title: 'Learn Angular',
      description: 'Study Angular framework and best practices',
      completed: false,
      createdDate: new Date(),
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: 2,
      title: 'Implement MVVM Pattern',
      description: 'Implement MVVM architectural pattern in Angular',
      completed: true,
      createdDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: 3,
      title: 'Create Test Cases',
      description: 'Write unit tests for components and services',
      completed: false,
      createdDate: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
    }
  ];

  constructor() {
    this.todos$.next([...this.todosList]);
  }

  /**
   * Get all todos as observable
   */
  getTodos(): Observable<TodoItem[]> {
    return this.todos$.asObservable();
  }

  /**
   * Add new todo
   */
  addTodo(todo: Omit<TodoItem, 'id' | 'createdDate'>): void {
    const newTodo: TodoItem = {
      ...todo,
      id: this.getNextId(),
      createdDate: new Date()
    };
    const todos = this.todos$.value;
    this.todos$.next([...todos, newTodo]);
  }

  /**
   * Update existing todo
   */
  updateTodo(id: number, updates: Partial<TodoItem>): void {
    const todos = this.todos$.value.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    );
    this.todos$.next(todos);
  }

  /**
   * Toggle todo completion status
   */
  toggleTodo(id: number): void {
    const todos = this.todos$.value.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.todos$.next(todos);
  }

  /**
   * Delete todo
   */
  deleteTodo(id: number): void {
    const todos = this.todos$.value.filter(todo => todo.id !== id);
    this.todos$.next(todos);
  }

  /**
   * Get completed todos count
   */
  getCompletedCount(): number {
    return this.todos$.value.filter(t => t.completed).length;
  }

  /**
   * Get pending todos count
   */
  getPendingCount(): number {
    return this.todos$.value.filter(t => !t.completed).length;
  }

  private getNextId(): number {
    return Math.max(0, ...this.todos$.value.map(t => t.id)) + 1;
  }
}
