import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createProduct, getProduct, updateProduct } from '../../api/productsApi';
import { ApiError } from '../../api/http';
import { ErrorBanner } from '../../components/ErrorBanner';
import { FormField } from '../../components/FormField';
import { LoadingMessage } from '../../components/LoadingMessage';
import { PageHeader } from '../../components/PageHeader';

export function ProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [active, setActive] = useState(true);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }
    setLoading(true);
    getProduct(id)
      .then((p) => {
        setName(p.name);
        setSku(p.sku);
        setPrice(String(p.price));
        setActive(p.active);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : 'Produto não encontrado');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    const priceNum = Number(price);
    if (!name.trim() || !sku.trim() || Number.isNaN(priceNum) || priceNum < 0) {
      setError('Preencha nome, SKU e preço válido.');
      return;
    }

    setSaving(true);
    try {
      const body = {
        name: name.trim(),
        sku: sku.trim(),
        price: priceNum,
        active,
      };
      if (isEdit && id) {
        await updateProduct(id, body);
      } else {
        await createProduct(body);
      }
      navigate('/products');
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Falha ao salvar');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingMessage />;
  }

  return (
    <div>
      <PageHeader title={isEdit ? 'Editar produto' : 'Novo produto'} />
      <ErrorBanner message={error} />
      <form className="form-card" onSubmit={onSubmit}>
        <FormField label="Nome" htmlFor="name">
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </FormField>
        <FormField label="SKU" htmlFor="sku">
          <input id="sku" value={sku} onChange={(e) => setSku(e.target.value)} required />
        </FormField>
        <FormField label="Preço" htmlFor="price">
          <input
            id="price"
            type="number"
            min={0}
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </FormField>
        {isEdit ? (
          <FormField label="Produto ativo" htmlFor="active" checkbox>
            <input id="active" type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          </FormField>
        ) : null}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Salvando…' : 'Salvar'}
          </button>
          <Link to="/products" className="btn">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}