/**
 * SERVICE: UserService
 * ViewModel for User management - handles business logic and state management
 * Simulates API calls with JSON data storage
 */
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, delay, of, switchMap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users$ = new BehaviorSubject<User[]>([]);
  
  // Mock JSON database
  private readonly usersDatabase: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1-234-567-8900',
      userType: 'admin',
      isActive: true,
      createdDate: new Date('2025-01-15'),
      lastModified: new Date('2025-01-15')
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1-234-567-8901',
      userType: 'user',
      isActive: true,
      createdDate: new Date('2025-02-01'),
      lastModified: new Date('2025-02-01')
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '+1-234-567-8902',
      userType: 'guest',
      isActive: false,
      createdDate: new Date('2025-01-20'),
      lastModified: new Date('2025-01-20')
    },
    {
      id: 4,
      name: 'Alice Williams',
      email: 'alice@example.com',
      phone: '+1-234-567-8903',
      userType: 'user',
      isActive: true,
      createdDate: new Date('2025-02-05'),
      lastModified: new Date('2025-02-05')
    }
  ];

  constructor() {
    // Initialize with mock data
    this.loadUsers();
  }

  /**
   * READ: Get all users as observable (simulates GET /api/users)
   */
  getUsers(): Observable<User[]> {
    return this.users$.asObservable();
  }

  /**
   * READ: Get user by ID (simulates GET /api/users/:id)
   */
  getUserById(id: number): Observable<User | undefined> {
    return of(this.users$.value.find(user => user.id === id)).pipe(
      delay(300) // Simulate network delay
    );
  }

  /**
   * CREATE: Add new user (simulates POST /api/users)
   */
  createUser(userData: Omit<User, 'id' | 'createdDate' | 'lastModified'>): Observable<User> {
    const newUser: User = {
      ...userData,
      id: this.getNextUserId(),
      createdDate: new Date(),
      lastModified: new Date()
    };
    
    // Simulate API call with delay
    return of(newUser).pipe(
      delay(500),
      switchMap(() => {
        const users = this.users$.value;
        this.users$.next([...users, newUser]);
        this.saveToJSON();
        return of(newUser);
      })
    );
  }

  /**
   * UPDATE: Edit existing user (simulates PUT /api/users/:id)
   */
  updateUser(id: number, updates: Partial<Omit<User, 'id' | 'createdDate'>>): Observable<User | undefined> {
    return of(null).pipe(
      delay(500),
      switchMap(() => {
        const users = this.users$.value.map(user =>
          user.id === id 
            ? { ...user, ...updates, lastModified: new Date() } 
            : user
        );
        
        const updatedUser = users.find(u => u.id === id);
        this.users$.next(users);
        this.saveToJSON();
        
        return of(updatedUser);
      })
    );
  }

  /**
   * DELETE: Delete user (simulates DELETE /api/users/:id)
   */
  deleteUser(id: number): Observable<boolean> {
    return of(true).pipe(
      delay(400),
      switchMap(() => {
        const users = this.users$.value.filter(user => user.id !== id);
        this.users$.next(users);
        this.saveToJSON();
        return of(true);
      })
    );
  }

  /**
   * Get users by type (simulates GET /api/users?type=admin)
   */
  getUsersByType(userType: string): Observable<User[]> {
    return of(this.users$.value.filter(u => u.userType === userType)).pipe(
      delay(300)
    );
  }

  /**
   * Get active users count
   */
  getActiveUsersCount(): number {
    return this.users$.value.filter(u => u.isActive).length;
  }

  /**
   * Get total users count
   */
  getTotalUsersCount(): number {
    return this.users$.value.length;
  }

  /**
   * Search users by name or email
   */
  searchUsers(searchTerm: string): Observable<User[]> {
    const term = searchTerm.toLowerCase();
    const results = this.users$.value.filter(u =>
      u.name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term)
    );
    return of(results).pipe(delay(200));
  }

  /**
   * Toggle user active status
   */
  toggleUserStatus(id: number): Observable<User | undefined> {
    const user = this.users$.value.find(u => u.id === id);
    if (user) {
      return this.updateUser(id, { isActive: !user.isActive });
    }
    return of(undefined);
  }

  /**
   * Simulate saving to JSON (in real app, would be API call)
   */
  private saveToJSON(): void {
    const jsonData = JSON.stringify(this.users$.value, null, 2);
    console.log('📁 Saved to JSON:', jsonData);
    // In a real app, this would call: 
    // this.http.post('/api/users/save', jsonData).subscribe(...)
  }

  /**
   * Load users from JSON (simulates loading from API)
   */
  private loadUsers(): void {
    // Simulate API response
    this.users$.next([...this.usersDatabase]);
    console.log('📂 Loaded from JSON:', this.usersDatabase);
  }

  /**
   * Helper: Generate next user ID
   */
  private getNextUserId(): number {
    return Math.max(0, ...this.users$.value.map(u => u.id)) + 1;
  }

  /**
   * Export all users as JSON
   */
  exportAsJSON(): string {
    return JSON.stringify(this.users$.value, null, 2);
  }

  /**
   * Clear all users (use with caution)
   */
  clearAllUsers(): Observable<boolean> {
    return of(true).pipe(
      delay(300),
      switchMap(() => {
        this.users$.next([]);
        this.saveToJSON();
        return of(true);
      })
    );
  }
}
