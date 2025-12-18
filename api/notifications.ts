import { apiFetch } from './http';

export type Notification = {
  id: string;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
};

export function listNotifications() {
  return apiFetch<Notification[]>('/notifications');
}

export function markNotificationRead(id: string) {
  return apiFetch<{ ok: true }>(`/notifications/${id}/read`, { method: 'PATCH' });
}
