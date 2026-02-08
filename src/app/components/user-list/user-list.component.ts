/**
 * COMPONENT: UserListComponent
 * View - Manages user list CRUD operations
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { UserService } from '../../shared/services/user.service';
import { User } from '../../shared/models/user.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users$: Observable<User[]>;
  
  showAddForm = false;
  editingUserId: number | null = null;
  showColumnSettings = false;
  
  formData = {
    name: '',
    email: '',
    phone: '',
    userType: 'user',
    isActive: true
  };

  totalUsers = 0;
  activeUsers = 0;

  selectedUserType = 'all';
  userTypes = ['admin', 'user', 'guest'];

  columns = [
    { key: 'name', label: 'USER.NAME', visible: true, width: 150 },
    { key: 'email', label: 'USER.EMAIL', visible: true, width: 200 },
    { key: 'phone', label: 'USER.PHONE', visible: true, width: 150 },
    { key: 'userType', label: 'USER.USER_TYPE', visible: true, width: 120 },
    { key: 'status', label: 'USER.STATUS', visible: true, width: 120 },
    { key: 'created', label: 'Created', visible: true, width: 130 },
    { key: 'actions', label: 'USER.ACTIONS', visible: true, width: 150 }
  ];

  constructor(private userService: UserService, private translate: TranslateService) {
    this.users$ = this.userService.getUsers();
    this.loadColumnSettings();
  }

  ngOnInit(): void {
    this.updateStats();
    this.users$.subscribe(() => this.updateStats());
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.resetForm();
    }
  }

  addUser(): void {
    if (this.isFormValid()) {
      this.userService.createUser({
        name: this.formData.name,
        email: this.formData.email,
        phone: this.formData.phone,
        userType: this.formData.userType,
        isActive: this.formData.isActive
      }).subscribe(() => {
        this.resetForm();
        this.showAddForm = false;
      });
    }
  }

  startEdit(user: User): void {
    this.editingUserId = user.id;
    this.formData = {
      name: user.name,
      email: user.email,
      phone: user.phone,
      userType: user.userType,
      isActive: user.isActive
    };
    this.showAddForm = true;
  }

  updateUser(): void {
    if (this.editingUserId && this.isFormValid()) {
      this.userService.updateUser(this.editingUserId, {
        name: this.formData.name,
        email: this.formData.email,
        phone: this.formData.phone,
        userType: this.formData.userType,
        isActive: this.formData.isActive
      }).subscribe(() => {
        this.resetForm();
        this.editingUserId = null;
        this.showAddForm = false;
      });
    }
  }

  deleteUser(id: number): void {
    this.translate.get('USER.DELETE_CONFIRM').subscribe((msg: string) => {
      if (confirm(msg)) {
        this.userService.deleteUser(id).subscribe();
      }
    });
  }

  toggleUserStatus(id: number): void {
    this.userService.toggleUserStatus(id).subscribe();
  }

  cancelEdit(): void {
    this.resetForm();
    this.editingUserId = null;
    this.showAddForm = false;
  }

  saveUser(): void {
    if (this.editingUserId) {
      this.updateUser();
    } else {
      this.addUser();
    }
  }

  isFormValid(): boolean {
    return (
      this.formData.name.trim() !== '' &&
      this.formData.email.trim() !== '' &&
      this.formData.phone.trim() !== '' &&
      this.formData.userType.trim() !== ''
    );
  }

  private resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      userType: 'user',
      isActive: true
    };
  }

  private updateStats(): void {
    this.totalUsers = this.userService.getTotalUsersCount();
    this.activeUsers = this.userService.getActiveUsersCount();
  }

  getFilteredUsers(users: User[]): User[] {
    if (this.selectedUserType === 'all') {
      return users;
    }
    return users.filter(u => u.userType === this.selectedUserType);
  }

  exportToJSON(): void {
    const jsonData = this.userService.exportAsJSON();
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/json;charset=UTF-8,' + encodeURIComponent(jsonData));
    element.setAttribute('download', 'users.json');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }

  getUserTypeBadgeClass(userType: string): string {
    switch(userType) {
      case 'admin': return 'badge-admin';
      case 'user': return 'badge-user';
      case 'guest': return 'badge-guest';
      default: return 'badge-default';
    }
  }

  getStatusClass(isActive: boolean): string {
    return isActive ? 'status-active' : 'status-inactive';
  }

  toggleColumnSettings(): void {
    this.showColumnSettings = !this.showColumnSettings;
  }

  toggleColumnVisibility(columnKey: string): void {
    const column = this.columns.find(c => c.key === columnKey);
    if (column) {
      column.visible = !column.visible;
      this.saveColumnSettings();
    }
  }

  updateColumnWidth(columnKey: string, width: number): void {
    const column = this.columns.find(c => c.key === columnKey);
    if (column) {
      column.width = width;
      this.saveColumnSettings();
    }
  }

  isColumnVisible(columnKey: string): boolean {
    const column = this.columns.find(c => c.key === columnKey);
    return column ? column.visible : true;
  }

  getColumnWidth(columnKey: string): number {
    const column = this.columns.find(c => c.key === columnKey);
    return column ? column.width : 150;
  }

  private saveColumnSettings(): void {
    localStorage.setItem('userTableColumns', JSON.stringify(this.columns));
  }

  private loadColumnSettings(): void {
    const saved = localStorage.getItem('userTableColumns');
    if (saved) {
      this.columns = JSON.parse(saved);
    }
  }
}
