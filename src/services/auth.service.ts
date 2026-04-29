import api from './api';

export interface LoginData { email: string; password: string; }
export interface RegisterData { email: string; username: string; first_name: string; last_name: string; password: string; password2: string; }

export const authService = {
  login: (data: LoginData) => api.post('/auth/login/', data),
  register: (data: RegisterData) => api.post('/auth/register/', data),
  logout: (refresh: string) => api.post('/auth/logout/', { refresh }),
  getProfile: () => api.get('/auth/profile/'),
  updateProfile: (data: Partial<RegisterData>) => api.patch('/auth/profile/', data),
  changePassword: (data: { old_password: string; new_password: string; new_password2: string }) =>
    api.post('/auth/change-password/', data),
};
