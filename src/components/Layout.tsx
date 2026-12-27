import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Início', end: true, icon: '⌂' },
  { to: '/customers', label: 'Clientes', end: false, icon: '👥' },
  { to: '/products', label: 'Produtos', end: false, icon: '📦' },
  { to: '/sales', label: 'Vendas', end: false, icon: '🧾' },
] as const;

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div className="app-shell">
      <header className="mobile-header">
        <button
          type="button"
          className="icon-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="icon-btn-bars" aria-hidden />
        </button>
        <div className="mobile-header-brand">
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>Gamma ERP</span>
        </div>
        <div className="mobile-header-spacer" aria-hidden />
      </header>

      <div
        className={`sidebar-backdrop${menuOpen ? ' is-visible' : ''}`}
        role="presentation"
        onClick={() => setMenuOpen(false)}
      />

      <aside className={`sidebar${menuOpen ? ' is-open' : ''}`}>
        <div className="sidebar-brand">
          <img src="/favicon.svg" alt="" width={36} height={36} />
          <div>
            <strong>Gamma ERP</strong>
            <span>Manager</span>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label="Principal">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="nav-link">
              <span className="nav-link-icon" aria-hidden>
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="app-body">
        <main className="content">
          <Outlet />
        </main>
        <nav className="bottom-nav" aria-label="Acesso rápido">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="bottom-nav-link">
              <span className="bottom-nav-icon" aria-hidden>
                {item.icon}
              </span>
              <span className="bottom-nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}