// This file exports TypeScript interfaces and types used throughout the application. 

export interface ExampleType {
  id: number;
  name: string;
  description?: string;
}

export type ApiResponse<T> = {
  data: T;
  error?: string;
};

export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
}