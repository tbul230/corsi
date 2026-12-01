import { Outlet } from 'react-router-dom';

const Layout = (): JSX.Element => (
  <div className="shell">
    <header className="masthead">
      <a href="/" className="wordmark">
        Corsi test
      </a>
    </header>
    <main className="page">
      <Outlet />
    </main>
  </div>
);

export default Layout;
