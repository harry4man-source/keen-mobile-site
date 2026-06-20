import { NavLink } from 'react-router-dom';
import type { PropsWithChildren } from 'react';

export function SiteLayout({ children }: PropsWithChildren) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="brand-lockup">
          <div className="brand-mark-wrap" aria-hidden="true">
            <img src="/K_no_background.png" alt="" className="brand-mark" />
          </div>
          <div>
            <p className="eyebrow">Keen Mobile App</p>
            <h1>Keen</h1>
          </div>
        </div>
        <nav className="site-nav" aria-label="Primary">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/support">Support</NavLink>
          <NavLink to="/feedback">Feedback</NavLink>
          <NavLink to="/data-deletion">Data deletion</NavLink>
          <NavLink to="/privacy">Privacy</NavLink>
          <NavLink to="/terms">Terms</NavLink>
        </nav>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <div>
          <p className="footer-title">Keen</p>
          <p>Keen helps people find each other for spontaneous plans, events, and shared availability.</p>
        </div>
        <div className="footer-links">
          <a href="mailto:info@ijrhservices.co.uk">info@ijrhservices.co.uk</a>
          <NavLink to="/data-deletion">Data deletion</NavLink>
          <span>keen-mobile-app.com</span>
        </div>
      </footer>
    </div>
  );
}
