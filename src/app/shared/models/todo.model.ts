/**
 * MODEL: TodoItem
 * Represents the data structure for a Todo item
 */
export interface TodoItem {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdDate: Date;
  dueDate?: Date;
}
