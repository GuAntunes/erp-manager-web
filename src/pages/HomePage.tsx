import { Link } from 'react-router-dom';

const QUICK_LINKS = [
  {
    to: '/sales/new',
    title: 'Nova venda',
    description: 'Abrir um rascunho e adicionar produtos.',
    icon: '🧾',
    variant: 'primary' as const,
  },
  {
    to: '/customers',
    title: 'Clientes',
    description: 'Cadastrar e editar contatos.',
    icon: '👥',
    variant: 'default' as const,
  },
  {
    to: '/products',
    title: 'Produtos',
    description: 'SKU, preço e disponibilidade.',
    icon: '📦',
    variant: 'default' as const,
  },
  {
    to: '/sales',
    title: 'Vendas',
    description: 'Acompanhar rascunhos e confirmadas.',
    icon: '📋',
    variant: 'default' as const,
  },
];

export function HomePage() {
  return (
    <div className="home-page">
      <header className="home-hero">
        <p className="home-eyebrow">Gamma ERP Manager</p>
        <h1 className="page-title">Bem-vindo</h1>
        <p className="page-subtitle">
          Gerencie clientes, catálogo e vendas em um só lugar — no computador ou no celular.
        </p>
      </header>

      <div className="home-grid">
        {QUICK_LINKS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`home-card home-card--${item.variant}`}
          >
            <span className="home-card-icon" aria-hidden>
              {item.icon}
            </span>
            <span className="home-card-title">{item.title}</span>
            <span className="home-card-desc">{item.description}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}