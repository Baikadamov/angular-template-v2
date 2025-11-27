export interface User {
  id: number | string;
  email: string;
  firstName: string;
  lastName: string;
  role?: string;
  avatar?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserResponse {
  user: User;
  token?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}
