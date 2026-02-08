/**
 * MODEL: User
 * Represents the data structure for a User
 */
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  userType: string; // e.g., 'admin', 'user', 'guest'
  isActive: boolean;
  createdDate: Date;
  lastModified: Date;
}
