import { useEffect, useState, type PropsWithChildren } from 'react';
import {
  SignInButton,
  SignOutButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
} from '../lib/clerk';
import { NavLink } from 'react-router-dom';
import { getUserRole, hasClerkAuth } from '../lib/auth';

function HeaderAccountControls({ onAction }: { onAction?: () => void }) {
  if (!hasClerkAuth) {
    return (
      <div className="site-account-controls">
        <NavLink to="/account" className="button button-secondary site-auth-button" onClick={onAction}>
          Sign in
        </NavLink>
      </div>
    );
  }

  return (
    <div className="site-account-controls">
      <SignedOut>
        <div className="site-auth-actions">
          <SignInButton mode="modal" forceRedirectUrl="/account">
            <button type="button" className="button button-secondary site-auth-button" onClick={onAction}>
              Sign in
            </button>
          </SignInButton>
        </div>
      </SignedOut>
      <SignedIn>
        <SignedInHeaderMeta onAction={onAction} />
      </SignedIn>
    </div>
  );
}

function SignedInHeaderMeta({ onAction }: { onAction?: () => void }) {
  return (
    <div className="site-signed-in-controls">
      <NavLink to="/account" className="site-account-summary site-account-link" onClick={onAction}>
        <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: 'site-user-avatar' } }} />
        <span className="site-account-link-label">Account</span>
      </NavLink>
      <SignOutButton>
        <button type="button" className="button button-secondary site-auth-button" onClick={onAction}>
          Sign out
        </button>
      </SignOutButton>
    </div>
  );
}

function AdminNavItem({ onAction }: { onAction?: () => void }) {
  const { isLoaded, user } = useUser();

  if (!isLoaded || !user) {
    return null;
  }

  const role = getUserRole(user.publicMetadata as Record<string, unknown> | undefined);
  if (role.toLowerCase() !== 'admin') {
    return null;
  }

  return (
    <NavLink to="/admin/feedback" onClick={onAction}>
      Admin
    </NavLink>
  );
}

export function SiteLayout({ children }: PropsWithChildren) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 641px)');
    const handleChange = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header-bar">
          <NavLink to="/" className="brand-lockup" onClick={closeMobileMenu} aria-label="Keen home">
            <img src="/keen-wordmark-white.svg?v=3" alt="Keen" className="brand-wordmark" />
          </NavLink>
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={isMobileMenuOpen}
            aria-controls="site-header-menu"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            <span className="site-menu-toggle-label">Menu</span>
            <span className="site-menu-toggle-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
        <div
          id="site-header-menu"
          className={`site-header-content${isMobileMenuOpen ? ' is-open' : ''}`}
        >
          <nav className="site-nav" aria-label="Primary">
            <a href="/#how-it-works" onClick={closeMobileMenu}>
              How it Works
            </a>
            <NavLink to="/privacy" onClick={closeMobileMenu}>
              Safety
            </NavLink>
            <NavLink to="/partner" onClick={closeMobileMenu}>
              Partners
            </NavLink>
            <NavLink to="/premium" onClick={closeMobileMenu}>
              KEEN Premium
            </NavLink>
            <NavLink to="/points" onClick={closeMobileMenu}>
              KEEN Points
            </NavLink>
            <SignedIn>
              <AdminNavItem onAction={closeMobileMenu} />
            </SignedIn>
          </nav>
          <div className="site-header-actions">
            <NavLink to="/join" className="button button-primary header-cta" onClick={closeMobileMenu}>
              Get Keen
            </NavLink>
            <HeaderAccountControls onAction={closeMobileMenu} />
          </div>
        </div>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <div className="footer-brand">
          <NavLink to="/" className="brand-lockup" aria-label="Keen home">
            <img src="/keen-wordmark-white.svg?v=3" alt="Keen" className="brand-wordmark" />
          </NavLink>
          <p>More life. Less planning.</p>
        </div>
        <div className="footer-links">
          <NavLink to="/support">Support</NavLink>
          <NavLink to="/careers">Careers</NavLink>
          <NavLink to="/partner">Partners</NavLink>
          <NavLink to="/feedback">Feedback</NavLink>
          <NavLink to="/privacy">Privacy & Safety</NavLink>
          <NavLink to="/data-deletion">Account Deletion</NavLink>
          <NavLink to="/terms">Terms</NavLink>
          <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a>
        </div>
        <p className="footer-small">© {new Date().getFullYear()} Keen Mobile App</p>
      </footer>
    </div>
  );
}
