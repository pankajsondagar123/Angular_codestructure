# Angular MVVM Project

A comprehensive Angular project demonstrating the **MVVM (Model-View-ViewModel)** architectural pattern with two complete CRUD feature examples.

## Project Structure

```
src/
├── app/
│   ├── components/          # Views (UI Components)
│   │   ├── todo-list/
│   │   │   ├── todo-list.component.ts
│   │   │   ├── todo-list.component.html
│   │   │   └── todo-list.component.css
│   │   └── user-list/
│   │       ├── user-list.component.ts
│   │       ├── user-list.component.html
│   │       └── user-list.component.css
│   ├── shared/
│   │   ├── models/          # Models (Data structures)
│   │   │   ├── todo.model.ts
│   │   │   └── user.model.ts
│   │   └── services/        # ViewModels (Business logic)
│   │       ├── todo.service.ts
│   │       └── user.service.ts
│   ├── app.component.ts
│   ├── app.component.html
│   └── app.component.css
├── main.ts
├── index.html
└── styles.css
```

## MVVM Pattern Explanation

### Model
- **Location**: `src/app/shared/models/`
- **Purpose**: Defines data structures and interfaces
- **Examples**: 
  - `TodoItem` interface for todo data
  - `User` interface for user data

### ViewModel
- **Location**: `src/app/shared/services/`
- **Purpose**: Contains business logic, state management, and data operations
- **Examples**:
  - `TodoService` handles all todo operations
  - `UserService` handles all user CRUD operations
- **Key Features**:
  - Manages application state using RxJS BehaviorSubject
  - Provides methods for CRUD operations
  - Simulates API calls with RxJS delay operators
  - Handles JSON data persistence
  - Handles calculations and data transformations

### View
- **Location**: `src/app/components/`
- **Purpose**: UI components that display data and handle user interactions
- **Examples**:
  - `TodoListComponent` renders the todo UI
  - `UserListComponent` renders the user management UI
- **Key Features**:
  - Uses async pipe to consume observables from ViewModel
  - Calls ViewModel methods for user actions
  - Handles form validation and user input
  - Displays filtered and sorted data
  - Focuses on presentation logic only

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Navigate to the project directory:
```bash
cd Angular_MVVM
```

2. Install dependencies:
```bash
npm install
```

### Development Server

Start the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload when you change source files.

### Build

Build the project for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Running Tests

Execute unit tests:
```bash
npm test
```

## MVVM Pattern Benefits

1. **Separation of Concerns**: Clear division between UI and business logic
2. **Testability**: Business logic can be tested independently
3. **Reusability**: Services can be reused across multiple components
4. **Maintainability**: Easy to locate and modify specific functionality
5. **Scalability**: Architecture scales well as the application grows

## Example Features

### Todo Management
The project includes a Todo application demonstrating:
- **Create** todos with title and description
- **Read** and display todos in a list
- **Update** todo completion status
- **Delete** todos
- Statistics showing completed and pending count

### User Management (CRUD with JSON)
The project includes a User management application demonstrating:
- **Create** users with full details (name, email, phone, type)
- **Read** and display users in a table with filtering
- **Update** user information and status
- **Delete** users with confirmation
- **JSON Data Persistence**: All operations simulate API calls with JSON data
- **Filter Users** by type (Admin, User, Guest)
- **Export Users** to JSON file
- **Statistics**: Total users, active users, inactive users
- **User Types**: Admin, User, Guest with different badge styles
- **Status Toggle**: Activate/deactivate users

## Key Files

### Todo Feature
- [TodoItem Model](src/app/shared/models/todo.model.ts) - Data structure
- [TodoService ViewModel](src/app/shared/services/todo.service.ts) - Business logic
- [TodoListComponent View](src/app/components/todo-list/todo-list.component.ts) - UI logic

### User Feature (CRUD with JSON)
- [User Model](src/app/shared/models/user.model.ts) - User data structure
- [UserService ViewModel](src/app/shared/services/user.service.ts) - Complete CRUD logic with JSON simulation
- [UserListComponent View](src/app/components/user-list/user-list.component.ts) - User management UI

### App Root
- [Main Component](src/app/app.component.ts) - Root component with navigation

## Best Practices Implemented

✅ Standalone components (Angular 17+)  
✅ RxJS Observables for reactive data flow  
✅ Dependency Injection for service management  
✅ Type-safe models with TypeScript interfaces  
✅ JSON data simulation (API-like flow without actual API)  
✅ Async pipe for automatic subscription management  
✅ Form validation and error handling  
✅ Responsive CSS Grid layouts  
✅ Complete CRUD operations (Create, Read, Update, Delete)  
✅ Data filtering and search functionality

✅ Responsive CSS styling  
✅ Component encapsulation with CSS modules  
✅ Path aliases for cleaner imports  

## Angular Version

- Angular 17.0.0
- RxJS 7.8.0
- TypeScript 5.2.0

## License

MIT
