import { NavLink } from 'react-router-dom';
import type { PropsWithChildren } from 'react';

export function SiteLayout({ children }: PropsWithChildren) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            K
          </div>
          <div>
            <p className="eyebrow">Keen Mobile App</p>
            <h1>Keen</h1>
          </div>
        </div>
        <nav className="site-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/support">Support</NavLink>
          <NavLink to="/privacy">Privacy</NavLink>
          <NavLink to="/terms">Terms</NavLink>
        </nav>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <p>Keen helps people find each other for spontaneous plans, events, and shared availability.</p>
        <p>support@keen-mobile-app.com</p>
      </footer>
    </div>
  );
}
