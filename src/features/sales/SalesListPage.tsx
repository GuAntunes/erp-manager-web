import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { listSales } from '../../api/salesApi';
import { ApiError } from '../../api/http';
import type { SaleResponse, SaleStatus } from '../../api/types';
import { ErrorBanner } from '../../components/ErrorBanner';
import { LoadingMessage } from '../../components/LoadingMessage';
import { PageHeader } from '../../components/PageHeader';
import { Pagination } from '../../components/Pagination';
import { FormField } from '../../components/FormField';
import { StatusBadge } from '../../components/StatusBadge';

const STATUS_FILTER: Array<{ value: SaleStatus | ''; label: string }> = [
  { value: '', label: 'Todos' },
  { value: 'DRAFT', label: 'Rascunho' },
  { value: 'CONFIRMED', label: 'Confirmada' },
  { value: 'CANCELLED', label: 'Cancelada' },
];

export function SalesListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') ?? '0');
  const status = (searchParams.get('status') ?? '') as SaleStatus | '';

  const [items, setItems] = useState<SaleResponse[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    listSales(page, 20, status || undefined)
      .then((data) => {
        setItems(data.content);
        setTotalPages(data.totalPages);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : 'Falha ao carregar vendas');
      })
      .finally(() => setLoading(false));
  }, [page, status]);

  const updateStatusFilter = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('status', value);
    } else {
      next.delete('status');
    }
    next.set('page', '0');
    setSearchParams(next);
  };

  return (
    <div>
      <PageHeader
        title="Vendas"
        subtitle="Rascunhos, confirmadas e canceladas."
        actions={
          <Link to="/sales/new" className="btn btn-primary">
            Nova venda
          </Link>
        }
      />
      <div className="card filter-card">
        <FormField label="Filtrar por status" htmlFor="status-filter">
          <select id="status-filter" value={status} onChange={(e) => updateStatusFilter(e.target.value)}>
            {STATUS_FILTER.map((s) => (
              <option key={s.value || 'all'} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </FormField>
      </div>
      <ErrorBanner message={error} />
      {loading ? <LoadingMessage /> : null}
      {!loading ? (
        <>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {items.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <code>{s.id.slice(0, 8)}…</code>
                    </td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                    <td>
                      {s.total.currency} {s.total.amount.toFixed(2)}
                    </td>
                    <td>
                      <Link to={`/sales/${s.id}`} className="btn btn-sm">
                        Abrir
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(next) => {
              const params = new URLSearchParams(searchParams);
              params.set('page', String(next));
              setSearchParams(params);
            }}
          />
        </>
      ) : null}
    </div>
  );
}