import { apiFetch } from './http';

export type CarStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD';

export type Car = {
  id: string;
  name: string;
  type: string;
  garageNo: string;
  imageUrl: string | null;
  quantity: number;
  price: number;
  status: CarStatus;
  createdAt: string;
  updatedAt: string;
};

export function listCars(params?: { search?: string; status?: CarStatus }) {
  const q = new URLSearchParams();
  if (params?.search) q.set('search', params.search);
  if (params?.status) q.set('status', params.status);
  const suffix = q.toString() ? `?${q.toString()}` : '';
  return apiFetch<Car[]>(`/cars${suffix}`);
}

export function createCar(input: {
  name: string;
  type: string;
  garageNo: string;
  imageUrl?: string;
  quantity: number;
  price: number;
  status: CarStatus;
}) {
  return apiFetch<Car>('/cars', { method: 'POST', body: JSON.stringify(input) });
}

export function deleteCar(id: string) {
  return apiFetch<{ ok: true }>(`/cars/${id}`, { method: 'DELETE' });
}
