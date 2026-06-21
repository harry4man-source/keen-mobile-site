import { useEffect, useState, type PropsWithChildren } from 'react';
import {
  SignInButton,
  SignOutButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
} from '@clerk/clerk-react';
import { NavLink } from 'react-router-dom';
import { getUserRole, hasClerkAuth } from '../lib/auth';

function HeaderAccountControls({ onAction }: { onAction?: () => void }) {
  if (!hasClerkAuth) {
    return null;
  }

  return (
    <div className="site-account-controls">
      <SignedOut>
        <div className="site-auth-actions">
          <SignInButton mode="modal">
            <button type="button" className="button button-secondary site-auth-button" onClick={onAction}>
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button type="button" className="button button-primary site-auth-button" onClick={onAction}>
              Create account
            </button>
          </SignUpButton>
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
          <div className="brand-lockup">
            <div className="brand-mark-wrap" aria-hidden="true">
              <img src="/K_no_background.png" alt="" className="brand-mark" />
            </div>
            <div>
              <p className="eyebrow">Keen Mobile App</p>
              <h1>Keen</h1>
            </div>
          </div>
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
            <NavLink to="/" onClick={closeMobileMenu}>
              Home
            </NavLink>
            <NavLink to="/support" onClick={closeMobileMenu}>
              Support
            </NavLink>
            <NavLink to="/feedback" onClick={closeMobileMenu}>
              Feedback
            </NavLink>
            <NavLink to="/data-deletion" onClick={closeMobileMenu}>
              Data deletion
            </NavLink>
            <NavLink to="/privacy" onClick={closeMobileMenu}>
              Privacy
            </NavLink>
            <NavLink to="/terms" onClick={closeMobileMenu}>
              Terms
            </NavLink>
            <SignedIn>
              <AdminNavItem onAction={closeMobileMenu} />
            </SignedIn>
          </nav>
          <HeaderAccountControls onAction={closeMobileMenu} />
        </div>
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
