import { apiDelete, apiGet, apiPost, apiPut } from './http';
import type {
  CreateCustomerRequest,
  CustomerPage,
  CustomerResponse,
  UpdateCustomerRequest,
} from './types';

export function listCustomers(page: number, size = 20): Promise<CustomerPage> {
  return apiGet<CustomerPage>(`/api/v1/customers?page=${page}&size=${size}`);
}

export function getCustomer(id: string): Promise<CustomerResponse> {
  return apiGet<CustomerResponse>(`/api/v1/customers/${id}`);
}

export function createCustomer(body: CreateCustomerRequest): Promise<CustomerResponse> {
  return apiPost<CustomerResponse>('/api/v1/customers', body);
}

export function updateCustomer(id: string, body: UpdateCustomerRequest): Promise<CustomerResponse> {
  return apiPut<CustomerResponse>(`/api/v1/customers/${id}`, body);
}

export function deleteCustomer(id: string): Promise<void> {
  return apiDelete(`/api/v1/customers/${id}`);
}