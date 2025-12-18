import { apiFetch } from './http';

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
};

export function listUsers() {
  return apiFetch<User[]>('/users');
}
