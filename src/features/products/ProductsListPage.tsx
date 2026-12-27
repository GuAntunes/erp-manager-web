import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { deleteProduct, listProducts } from '../../api/productsApi';
import { ApiError } from '../../api/http';
import type { ProductResponse } from '../../api/types';
import { ErrorBanner } from '../../components/ErrorBanner';
import { LoadingMessage } from '../../components/LoadingMessage';
import { PageHeader } from '../../components/PageHeader';
import { Pagination } from '../../components/Pagination';

export function ProductsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') ?? '0');

  const [items, setItems] = useState<ProductResponse[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    listProducts(page)
      .then((data) => {
        setItems(data.content);
        setTotalPages(data.totalPages);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : 'Falha ao carregar produtos');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [page]);

  const onDelete = async (id: string, name: string) => {
    if (!window.confirm(`Excluir o produto "${name}"?`)) {
      return;
    }
    try {
      await deleteProduct(id);
      load();
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Falha ao excluir');
    }
  };

  return (
    <div>
      <PageHeader
        title="Produtos"
        subtitle="Catálogo, SKU e preços."
        actions={
          <Link to="/products/new" className="btn btn-primary">
            Novo produto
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
                  <th>SKU</th>
                  <th>Preço</th>
                  <th>Ativo</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.sku}</td>
                    <td>{p.price.toFixed(2)}</td>
                    <td>{p.active ? 'Sim' : 'Não'}</td>
                    <td>
                      <div className="table-actions">
                        <Link to={`/products/${p.id}/edit`} className="btn btn-sm">
                          Editar
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => onDelete(p.id, p.name)}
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
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(next) => setSearchParams({ page: String(next) })}
          />
        </>
      ) : null}
    </div>
  );
}