import { apiDelete, apiGet, apiPost, apiPut } from './http';
import type {
  CreateProductRequest,
  ProductPage,
  ProductResponse,
  UpdateProductRequest,
} from './types';

export function listProducts(page: number, size = 20): Promise<ProductPage> {
  return apiGet<ProductPage>(`/api/v1/products?page=${page}&size=${size}`);
}

export function getProduct(id: string): Promise<ProductResponse> {
  return apiGet<ProductResponse>(`/api/v1/products/${id}`);
}

export function createProduct(body: CreateProductRequest): Promise<ProductResponse> {
  return apiPost<ProductResponse>('/api/v1/products', body);
}

export function updateProduct(id: string, body: UpdateProductRequest): Promise<ProductResponse> {
  return apiPut<ProductResponse>(`/api/v1/products/${id}`, body);
}

export function deleteProduct(id: string): Promise<void> {
  return apiDelete(`/api/v1/products/${id}`);
}