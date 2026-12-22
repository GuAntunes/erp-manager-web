import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CustomerFormPage } from './features/customers/CustomerFormPage';
import { CustomersListPage } from './features/customers/CustomersListPage';
import { ProductFormPage } from './features/products/ProductFormPage';
import { ProductsListPage } from './features/products/ProductsListPage';
import { NewSalePage } from './features/sales/NewSalePage';
import { SaleDetailPage } from './features/sales/SaleDetailPage';
import { SalesListPage } from './features/sales/SalesListPage';
import { HomePage } from './pages/HomePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="customers" element={<CustomersListPage />} />
          <Route path="customers/new" element={<CustomerFormPage />} />
          <Route path="customers/:id/edit" element={<CustomerFormPage />} />
          <Route path="products" element={<ProductsListPage />} />
          <Route path="products/new" element={<ProductFormPage />} />
          <Route path="products/:id/edit" element={<ProductFormPage />} />
          <Route path="sales" element={<SalesListPage />} />
          <Route path="sales/new" element={<NewSalePage />} />
          <Route path="sales/:id" element={<SaleDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}