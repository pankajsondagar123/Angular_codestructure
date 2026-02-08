# MVVM Pattern Documentation

## What is MVVM?

MVVM (Model-View-ViewModel) is a structural design pattern that separates an application into three interconnected components:

### 1. Model (M)
The data layer of the application. It represents the core business logic and data structures.

**In Angular:**
- Defined as TypeScript interfaces or classes
- Located in `shared/models/` directory
- Contains no UI logic or service logic
- Purely represents data contracts

**Example:**
```typescript
export interface TodoItem {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdDate: Date;
  dueDate?: Date;
}
```

### 2. ViewModel (VM)
The bridge between Model and View. It contains all business logic, state management, and operations.

**In Angular:**
- Implemented as Services
- Located in `shared/services/` directory
- Manages application state using RxJS
- Provides observable streams of data
- Contains all business logic methods

**Responsibilities:**
- State management
- Data transformation
- Business operations
- Data validation
- API communication (if applicable)

**Example:**
```typescript
@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos$ = new BehaviorSubject<TodoItem[]>([]);

  getTodos(): Observable<TodoItem[]> {
    return this.todos$.asObservable();
  }

  addTodo(todo: Omit<TodoItem, 'id' | 'createdDate'>): void {
    // Business logic here
  }
}
```

### 3. View (V)
The presentation layer that displays data to users and handles user interactions.

**In Angular:**
- Implemented as Components
- Located in `components/` directory
- Contains only UI logic
- Binds to ViewModel (Service) through dependency injection
- Delegates all business logic to ViewModel

**Responsibilities:**
- Render UI
- Bind to data from ViewModel
- Handle user events
- Format and display data

**Example:**
```typescript
@Component({
  selector: 'app-todo-list',
  template: `...`,
  styleUrls: ['...']
})
export class TodoListComponent implements OnInit {
  todos$: Observable<TodoItem[]>;

  constructor(private todoService: TodoService) {
    this.todos$ = this.todoService.getTodos();
  }

  addTodo(): void {
    this.todoService.addTodo({...}); // Delegate to ViewModel
  }
}
```

## Data Flow in MVVM

```
┌─────────────────────────────────────────────┐
│            VIEW (Component)                  │
│  - Displays data                             │
│  - Handles user events                       │
│  - Calls ViewModel methods                   │
└────────────────┬────────────────────────────┘
                 │
              ┌──▼──┐
              │ BI- │ Dependency Injection
              │ DI  │
              └──┬──┘
                 │
┌────────────────▼────────────────────────────┐
│        VIEWMODEL (Service)                   │
│  - Manages state (BehaviorSubject)           │
│  - Provides data as Observables              │
│  - Implements business logic                 │
│  - Transforms data                           │
└────────────────┬────────────────────────────┘
                 │
                 │ Uses/Manipulates
                 │
┌────────────────▼────────────────────────────┐
│         MODEL (Interface/Class)              │
│  - Data structures                           │
│  - Type definitions                          │
│  - No logic                                  │
└─────────────────────────────────────────────┘
```

## Communication Between Layers

### View → ViewModel
The View calls methods on the ViewModel (Service) in response to user actions:

```typescript
// In View (Component)
deleteItem(id: number): void {
  this.viewModelService.deleteItem(id); // Call ViewModel method
}
```

### ViewModel → View
The View subscribes to data streams (Observables) provided by the ViewModel:

```typescript
// In View (Component)
todos$: Observable<TodoItem[]>;

constructor(private viewModelService: TodoService) {
  this.todos$ = this.viewModelService.getTodos(); // Subscribe to data
}
```

```html
<!-- In View Template -->
<div *ngFor="let todo of todos$ | async">
  {{ todo.title }}
</div>
```

### ViewModel → Model
The ViewModel uses Model interfaces/types to ensure type safety:

```typescript
// In ViewModel (Service)
private items: TodoItem[] = []; // Using Model type

addItem(item: Omit<TodoItem, 'id'>): void {
  const newItem: TodoItem = { // Creating Model instance
    ...item,
    id: this.generateId()
  };
  this.items.push(newItem);
}
```

## Advantages of MVVM Pattern

### 1. **Separation of Concerns**
- Each layer has a single responsibility
- Easy to understand and modify each layer independently

### 2. **Testability**
- Business logic (ViewModel) can be tested without UI
- Easier to write unit tests for services
- Mock services in component tests

### 3. **Reusability**
- Services (ViewModels) can be shared across multiple components
- Reduce code duplication
- Promote DRY (Don't Repeat Yourself) principle

### 4. **Maintainability**
- Clear structure makes it easy to locate code
- Easier to debug issues
- Easier to add new features

### 5. **Scalability**
- Pattern scales well as application grows
- Easy to refactor as requirements change
- Supports team development

### 6. **Loose Coupling**
- Components depend on abstractions (services)
- Easy to swap implementations
- Facilitates dependency injection

## Best Practices

### 1. Keep Views Simple
```typescript
// ✅ Good - View just displays and delegates
addTodo(): void {
  this.todoService.addTodo(this.newTodo);
}

// ❌ Bad - View contains business logic
addTodo(): void {
  if (this.newTodo.title.length > 5) {
    const todo = {
      ...this.newTodo,
      id: this.items.length + 1,
      createdDate: new Date()
    };
    this.items.push(todo);
  }
}
```

### 2. Use Observables in Services
```typescript
// ✅ Good - Using Observables for reactive updates
private todos$ = new BehaviorSubject<TodoItem[]>([]);

getTodos(): Observable<TodoItem[]> {
  return this.todos$.asObservable();
}

// ❌ Bad - Direct array manipulation
todos: TodoItem[] = [];

getTodos(): TodoItem[] {
  return this.todos;
}
```

### 3. Inject Services via Constructor
```typescript
// ✅ Good - Clear dependencies
constructor(private todoService: TodoService) {}

// ❌ Bad - Hard to test
constructor() {
  this.todoService = new TodoService();
}
```

### 4. Use Async Pipe in Templates
```html
<!-- ✅ Good - Automatic subscription management -->
<div *ngFor="let todo of todos$ | async">
  {{ todo.title }}
</div>

<!-- ❌ Bad - Manual subscription management -->
<div *ngFor="let todo of todos">
  {{ todo.title }}
</div>
```

### 5. Model Interfaces Only
```typescript
// ✅ Good - Model is just a contract
export interface TodoItem {
  id: number;
  title: string;
  completed: boolean;
}

// ❌ Bad - Adding methods to model
export class TodoItem {
  constructor(public id: number, public title: string) {}
  
  validate(): boolean {
    return this.title.length > 0;
  }
}
```

## Folder Structure Guidelines

```
src/app/
├── components/          # Views (UI Components)
│   ├── todo-list/
│   ├── todo-item/
│   └── todo-form/
│
├── shared/
│   ├── models/         # Models (Data contracts)
│   │   ├── todo.model.ts
│   │   └── user.model.ts
│   │
│   ├── services/       # ViewModels (Business logic)
│   │   ├── todo.service.ts
│   │   └── user.service.ts
│   │
│   └── utils/          # Utility functions
│       ├── helpers.ts
│       └── validators.ts
│
└── app.component.ts    # Root component
```

## When to Use MVVM

✅ **Use MVVM when:**
- Building medium to large applications
- Team has multiple developers
- Complex business logic exists
- Application requires testing
- Need clear separation of concerns
- Building reusable components

❌ **May not be necessary for:**
- Very simple static websites
- Single-page micro-apps
- Rapid prototypes (but still beneficial)

## Conclusion

MVVM is a powerful architectural pattern that provides structure and maintainability to Angular applications. It promotes clean code, testability, and reusability, making it ideal for professional and scalable applications.
