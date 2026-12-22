import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { listProducts } from '../../api/productsApi';
import {
  addSaleLine,
  applySaleDiscount,
  cancelSale,
  changeSaleLineQuantity,
  confirmSale,
  getSaleWorkspace,
  removeSaleLine,
} from '../../api/salesApi';
import { ApiError } from '../../api/http';
import type { ProductResponse, SaleResponse, SaleWorkspace } from '../../api/types';
import { ErrorBanner } from '../../components/ErrorBanner';
import { FormField } from '../../components/FormField';
import { LoadingMessage } from '../../components/LoadingMessage';
import { PageHeader } from '../../components/PageHeader';

function formatMoney(amount: number, currency: string) {
  return `${currency} ${amount.toFixed(2)}`;
}

export function SaleDetailPage() {
  const { id } = useParams();
  const [workspace, setWorkspace] = useState<SaleWorkspace | null>(null);
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [discountAmount, setDiscountAmount] = useState('0');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const sale = workspace?.sale;

  const refresh = async () => {
    if (!id) {
      return;
    }
    const data = await getSaleWorkspace(id);
    setWorkspace(data);
  };

  useEffect(() => {
    if (!id) {
      return;
    }
    setLoading(true);
    Promise.all([getSaleWorkspace(id), listProducts(0, 100)])
      .then(([ws, productPage]) => {
        setWorkspace(ws);
        const active = productPage.content.filter((p) => p.active);
        setProducts(active);
        if (active[0]) {
          setProductId(active[0].id);
        }
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : 'Falha ao carregar venda');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const runAction = async (action: () => Promise<SaleResponse>) => {
    setBusy(true);
    setError('');
    try {
      const updated = await action();
      setWorkspace((prev) => ({
        sale: updated,
        customer: prev?.customer ?? { id: updated.customerId, name: '' },
      }));
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Operação falhou');
    } finally {
      setBusy(false);
    }
  };

  const onAddLine = (event: FormEvent) => {
    event.preventDefault();
    if (!id) {
      return;
    }
    const qty = Number(quantity);
    if (!productId || Number.isNaN(qty) || qty < 1) {
      setError('Produto e quantidade válidos são obrigatórios.');
      return;
    }
    void runAction(() => addSaleLine(id, { productId, quantity: qty }));
  };

  const onApplyDiscount = (event: FormEvent) => {
    event.preventDefault();
    if (!id || !sale) {
      return;
    }
    const amount = Number(discountAmount);
    if (Number.isNaN(amount) || amount < 0) {
      setError('Desconto inválido.');
      return;
    }
    void runAction(() =>
      applySaleDiscount(id, { amount, currency: sale.subtotal.currency }),
    );
  };

  const isDraft = sale?.status === 'DRAFT';

  if (loading) {
    return <LoadingMessage />;
  }

  if (!sale || !workspace) {
    return <ErrorBanner message={error || 'Venda não encontrada'} />;
  }

  return (
    <div>
      <PageHeader
        title={`Venda ${sale.id.slice(0, 8)}…`}
        actions={
          <Link to="/sales" className="btn">
            Voltar
          </Link>
        }
      />
      <ErrorBanner message={error} />

      <div className="card">
        <h3>Resumo</h3>
        <p>
          <strong>Cliente:</strong> {workspace.customer.name}
        </p>
        <p>
          <strong>Status:</strong> {sale.status}
        </p>
        <p>
          <strong>Subtotal:</strong> {formatMoney(sale.subtotal.amount, sale.subtotal.currency)}
        </p>
        <p>
          <strong>Desconto:</strong> {formatMoney(sale.discount.amount, sale.discount.currency)}
        </p>
        <p>
          <strong>Total:</strong> {formatMoney(sale.total.amount, sale.total.currency)}
        </p>
      </div>

      <div className="card">
        <h3>Linhas</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Produto</th>
              <th>Qtd</th>
              <th>Preço unit.</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {sale.lines.map((line) => (
              <tr key={line.lineNumber}>
                <td>{line.lineNumber}</td>
                <td>{line.productNameSnapshot}</td>
                <td>{line.quantity}</td>
                <td>{formatMoney(line.unitPrice.amount, line.unitPrice.currency)}</td>
                <td>
                  {isDraft ? (
                    <div className="table-actions">
                      <button
                        type="button"
                        className="btn"
                        disabled={busy}
                        onClick={() =>
                          void runAction(() =>
                            changeSaleLineQuantity(id!, line.lineNumber, { quantity: line.quantity + 1 }),
                          )
                        }
                      >
                        +1
                      </button>
                      <button
                        type="button"
                        className="btn"
                        disabled={busy || line.quantity <= 1}
                        onClick={() =>
                          void runAction(() =>
                            changeSaleLineQuantity(id!, line.lineNumber, { quantity: line.quantity - 1 }),
                          )
                        }
                      >
                        -1
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        disabled={busy}
                        onClick={() => void runAction(() => removeSaleLine(id!, line.lineNumber))}
                      >
                        Remover
                      </button>
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isDraft ? (
        <>
          <div className="card">
            <h3>Adicionar linha</h3>
            <form className="inline-form" onSubmit={onAddLine}>
              <FormField label="Produto" htmlFor="product">
                <select id="product" value={productId} onChange={(e) => setProductId(e.target.value)}>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku})
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Quantidade" htmlFor="qty">
                <input id="qty" type="number" min={1} value={quantity} onChange={(e) => setQuantity(e.target.value)} />
              </FormField>
              <button type="submit" className="btn btn-primary" disabled={busy}>
                Adicionar
              </button>
            </form>
          </div>

          <div className="card">
            <h3>Desconto</h3>
            <form className="inline-form" onSubmit={onApplyDiscount}>
              <FormField label="Valor" htmlFor="discount">
                <input
                  id="discount"
                  type="number"
                  min={0}
                  step="0.01"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(e.target.value)}
                />
              </FormField>
              <button type="submit" className="btn" disabled={busy}>
                Aplicar
              </button>
            </form>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={busy || sale.lines.length === 0}
              onClick={() => void runAction(() => confirmSale(id!))}
            >
              Confirmar venda
            </button>
            <button type="button" className="btn btn-danger" disabled={busy} onClick={() => void runAction(() => cancelSale(id!))}>
              Cancelar venda
            </button>
            <button type="button" className="btn" disabled={busy} onClick={() => void refresh()}>
              Atualizar
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}