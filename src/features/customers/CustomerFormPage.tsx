import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createCustomer, getCustomer, updateCustomer } from '../../api/customersApi';
import { ApiError } from '../../api/http';
import { ErrorBanner } from '../../components/ErrorBanner';
import { FormField } from '../../components/FormField';
import { LoadingMessage } from '../../components/LoadingMessage';
import { PageHeader } from '../../components/PageHeader';

export function CustomerFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [optionalNotes, setOptionalNotes] = useState('');
  const [active, setActive] = useState(true);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }
    setLoading(true);
    getCustomer(id)
      .then((c) => {
        setName(c.name);
        setPhone(c.phone);
        setEmail(c.email);
        setOptionalNotes(c.optionalNotes ?? '');
        setActive(c.active);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : 'Cliente não encontrado');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Preencha nome, telefone e e-mail.');
      return;
    }

    setSaving(true);
    try {
      const notes = optionalNotes.trim() || null;
      if (isEdit && id) {
        await updateCustomer(id, {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          optionalNotes: notes,
          active,
        });
      } else {
        await createCustomer({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          optionalNotes: notes,
          active,
        });
      }
      navigate('/customers');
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
      <PageHeader title={isEdit ? 'Editar cliente' : 'Novo cliente'} />
      <ErrorBanner message={error} />
      <form className="form-card" onSubmit={onSubmit}>
        <FormField label="Nome" htmlFor="name">
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </FormField>
        <FormField label="Telefone" htmlFor="phone">
          <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        </FormField>
        <FormField label="E-mail" htmlFor="email">
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </FormField>
        <FormField label="Observações" htmlFor="notes">
          <textarea id="notes" rows={3} value={optionalNotes} onChange={(e) => setOptionalNotes(e.target.value)} />
        </FormField>
        {isEdit ? (
          <FormField label="Cliente ativo" htmlFor="active" checkbox>
            <input id="active" type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          </FormField>
        ) : null}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Salvando…' : 'Salvar'}
          </button>
          <Link to="/customers" className="btn">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}