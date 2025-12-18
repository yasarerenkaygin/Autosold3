import { http } from './http';

export type Role = 'customer' | 'sales' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  return http<AuthResponse>('/auth/login', {
    method: 'POST',
    json: { email, password },
  });
}

export async function register(name: string, email: string, password: string): Promise<AuthResponse> {
  return http<AuthResponse>('/auth/register', {
    method: 'POST',
    json: { name, email, password },
  });
}

export async function logout(): Promise<{ ok: boolean }> {
  return http<{ ok: boolean }>('/auth/logout', { method: 'POST' });
}

export async function me(): Promise<AuthUser> {
  return http<AuthUser>('/auth/me', { method: 'GET' });
}

export async function refresh(): Promise<{ accessToken: string | null; user?: AuthUser }> {
  return http<{ accessToken: string | null; user?: AuthUser }>('/auth/refresh', { method: 'POST' });
}
