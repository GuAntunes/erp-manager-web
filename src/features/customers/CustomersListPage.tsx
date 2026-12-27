import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { deleteCustomer, listCustomers } from '../../api/customersApi';
import { ApiError } from '../../api/http';
import type { CustomerResponse } from '../../api/types';
import { ErrorBanner } from '../../components/ErrorBanner';
import { LoadingMessage } from '../../components/LoadingMessage';
import { PageHeader } from '../../components/PageHeader';
import { Pagination } from '../../components/Pagination';

export function CustomersListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') ?? '0');

  const [items, setItems] = useState<CustomerResponse[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    listCustomers(page)
      .then((data) => {
        setItems(data.content);
        setTotalPages(data.totalPages);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : 'Falha ao carregar clientes');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [page]);

  const onDelete = async (id: string, name: string) => {
    if (!window.confirm(`Excluir o cliente "${name}"?`)) {
      return;
    }
    try {
      await deleteCustomer(id);
      load();
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Falha ao excluir');
    }
  };

  const setPage = (next: number) => {
    setSearchParams({ page: String(next) });
  };

  return (
    <div>
      <PageHeader
        title="Clientes"
        subtitle="Cadastro e contatos."
        actions={
          <Link to="/customers/new" className="btn btn-primary">
            Novo cliente
          </Link>
        }
      />
      <ErrorBanner message={error} />
      {loading ? <LoadingMessage /> : null}
      {!loading ? (
        <>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Telefone</th>
                  <th>Ativo</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{c.active ? 'Sim' : 'Não'}</td>
                    <td>
                      <div className="table-actions">
                        <Link to={`/customers/${c.id}/edit`} className="btn btn-sm">
                          Editar
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => onDelete(c.id, c.name)}
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : null}
    </div>
  );
}