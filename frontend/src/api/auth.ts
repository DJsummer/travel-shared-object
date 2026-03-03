import apiClient from './client'

export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  username: string
  email: string
  password: string
}

export interface User {
  id: string
  username: string
  email: string
  role: 'user' | 'admin'
}

export interface AuthResponse {
  success: boolean
  message: string
  data: {
    user: User
    token: string
  }
}

export const authApi = {
  login: (data: LoginData) => apiClient.post<AuthResponse>('/auth/login', data),
  
  register: (data: RegisterData) => apiClient.post<AuthResponse>('/auth/register', data),
  
  getCurrentUser: () => apiClient.get<{ success: boolean; data: { user: User } }>('/auth/me'),
}
