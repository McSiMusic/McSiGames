import { Link, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="app">
      <header className="page-header">
        <div className="page-brand">McSiGames</div>
        <nav className="page-nav">
          <Link to="/">Games</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main className="page-content">
        <Outlet />
      </main>

      <footer className="page-footer">Authored by McSimusic</footer>
    </div>
  );
}

export default Layout;
