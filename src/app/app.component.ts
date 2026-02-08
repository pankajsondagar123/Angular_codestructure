import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { UserListComponent } from './components/user-list/user-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, TodoListComponent, UserListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  currentSection = 'todos';
  currentLang = 'en';
  languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'de', name: 'Deutsch' }
  ];

  constructor(private translate: TranslateService) {
    this.translate.use('en');
  }

  switchSection(section: string): void {
    this.currentSection = section;
  }

  changeLanguage(lang: string): void {
    this.currentLang = lang;
    this.translate.use(lang);
  }
}
