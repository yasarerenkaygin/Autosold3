import { apiFetch } from './http';

export type Conversation = {
  id: string;
  key: string;
  updatedAt: string;
  participants: { userId: string; user?: { id: string; name: string; email: string } }[];
  unreadCount: number;
};

export type Message = {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
};

export function listConversations() {
  return apiFetch<Conversation[]>('/chats/conversations');
}

export function getMessages(conversationId: string) {
  return apiFetch<Message[]>(`/chats/conversations/${conversationId}/messages`);
}

export function sendMessage(receiverId: string, content: string) {
  return apiFetch<Message>('/chats/messages', { method: 'POST', body: JSON.stringify({ receiverId, content }) });
}
