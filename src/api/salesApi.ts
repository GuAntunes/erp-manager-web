import { apiDeleteJson, apiGet, apiPost, apiPut } from './http';
import type {
  AddSaleLineRequest,
  ApplySaleDiscountRequest,
  ChangeSaleLineQuantityRequest,
  CreateSaleRequest,
  SalePage,
  SaleResponse,
  SaleStatus,
  SaleWorkspace,
} from './types';

export function listSales(page: number, size = 20, status?: SaleStatus): Promise<SalePage> {
  const params = new URLSearchParams({ page: String(page), size: String(size) });
  if (status) {
    params.set('status', status);
  }
  return apiGet<SalePage>(`/api/v1/sales?${params}`);
}

export function getSale(id: string): Promise<SaleResponse> {
  return apiGet<SaleResponse>(`/api/v1/sales/${id}`);
}

export function getSaleWorkspace(id: string): Promise<SaleWorkspace> {
  return apiGet<SaleWorkspace>(`/api/v1/sales/${id}/workspace`);
}

export function createSale(body: CreateSaleRequest): Promise<SaleResponse> {
  return apiPost<SaleResponse>('/api/v1/sales', body);
}

export function addSaleLine(saleId: string, body: AddSaleLineRequest): Promise<SaleResponse> {
  return apiPost<SaleResponse>(`/api/v1/sales/${saleId}/lines`, body);
}

export function changeSaleLineQuantity(
  saleId: string,
  lineNumber: number,
  body: ChangeSaleLineQuantityRequest,
): Promise<SaleResponse> {
  return apiPut<SaleResponse>(`/api/v1/sales/${saleId}/lines/${lineNumber}`, body);
}

export function removeSaleLine(saleId: string, lineNumber: number): Promise<SaleResponse> {
  return apiDeleteJson<SaleResponse>(`/api/v1/sales/${saleId}/lines/${lineNumber}`);
}

export function applySaleDiscount(
  saleId: string,
  body: ApplySaleDiscountRequest,
): Promise<SaleResponse> {
  return apiPost<SaleResponse>(`/api/v1/sales/${saleId}/discount`, body);
}

export function confirmSale(saleId: string): Promise<SaleResponse> {
  return apiPost<SaleResponse>(`/api/v1/sales/${saleId}/confirm`, {});
}

export function cancelSale(saleId: string): Promise<SaleResponse> {
  return apiPost<SaleResponse>(`/api/v1/sales/${saleId}/cancel`, {});
}