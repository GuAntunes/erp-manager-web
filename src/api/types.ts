export type ErrorResponse = {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
};

export type PageMeta = {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
};

export type CustomerResponse = {
  id: string;
  name: string;
  phone: string;
  email: string;
  optionalNotes?: string | null;
  active: boolean;
  createdAt: string;
};

export type CustomerPage = PageMeta & { content: CustomerResponse[] };

export type CreateCustomerRequest = {
  name: string;
  phone: string;
  email: string;
  optionalNotes?: string | null;
  active?: boolean;
};

export type UpdateCustomerRequest = {
  name: string;
  phone: string;
  email: string;
  optionalNotes?: string | null;
  active: boolean;
};

export type ProductResponse = {
  id: string;
  name: string;
  sku: string;
  active: boolean;
  price: number;
  createdAt: string;
};

export type ProductPage = PageMeta & { content: ProductResponse[] };

export type CreateProductRequest = {
  name: string;
  sku: string;
  price: number;
  active?: boolean;
};

export type UpdateProductRequest = {
  name: string;
  sku: string;
  price: number;
  active: boolean;
};

export type MoneyResponse = {
  amount: number;
  currency: string;
};

export type SaleLineResponse = {
  lineNumber: number;
  productId: string;
  productNameSnapshot: string;
  quantity: number;
  unitPrice: MoneyResponse;
};

export type SaleStatus = 'DRAFT' | 'CONFIRMED' | 'CANCELLED';

export type SaleResponse = {
  id: string;
  customerId: string;
  status: SaleStatus;
  lines: SaleLineResponse[];
  subtotal: MoneyResponse;
  discount: MoneyResponse;
  total: MoneyResponse;
  confirmedAt?: string | null;
};

export type SalePage = PageMeta & { content: SaleResponse[] };

export type CreateSaleRequest = {
  customerId: string;
};

export type AddSaleLineRequest = {
  productId: string;
  quantity: number;
};

export type ChangeSaleLineQuantityRequest = {
  quantity: number;
};

export type ApplySaleDiscountRequest = {
  amount: number;
  currency: string;
};

export type SaleWorkspace = {
  sale: SaleResponse;
  customer: {
    id: string;
    name: string;
  };
};