import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>ERP Manager</h1>
        <nav>
          <NavLink to="/" end>
            Início
          </NavLink>
          <NavLink to="/customers">Clientes</NavLink>
          <NavLink to="/products">Produtos</NavLink>
          <NavLink to="/sales">Vendas</NavLink>
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}