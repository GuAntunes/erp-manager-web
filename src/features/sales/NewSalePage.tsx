import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { listCustomers } from '../../api/customersApi';
import { createSale } from '../../api/salesApi';
import { ApiError } from '../../api/http';
import type { CustomerResponse } from '../../api/types';
import { ErrorBanner } from '../../components/ErrorBanner';
import { FormField } from '../../components/FormField';
import { LoadingMessage } from '../../components/LoadingMessage';
import { PageHeader } from '../../components/PageHeader';

export function NewSalePage() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState<CustomerResponse[]>([]);
  const [customerId, setCustomerId] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listCustomers(0, 100)
      .then((page) => {
        const active = page.content.filter((c) => c.active);
        setCustomers(active);
        if (active[0]) {
          setCustomerId(active[0].id);
        }
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : 'Falha ao carregar clientes');
      })
      .finally(() => setLoading(false));
  }, []);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!customerId) {
      setError('Selecione um cliente.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const sale = await createSale({ customerId });
      navigate(`/sales/${sale.id}`);
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Falha ao criar venda');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingMessage />;
  }

  return (
    <div>
      <PageHeader title="Nova venda" />
      <ErrorBanner message={error} />
      <form className="form-card" onSubmit={onSubmit}>
        <FormField label="Cliente" htmlFor="customer">
          <select id="customer" value={customerId} onChange={(e) => setCustomerId(e.target.value)} required>
            {customers.length === 0 ? <option value="">Nenhum cliente ativo</option> : null}
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving || !customerId}>
            {saving ? 'Criando…' : 'Criar rascunho'}
          </button>
          <Link to="/sales" className="btn">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}