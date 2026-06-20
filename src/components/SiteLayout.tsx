import type { PropsWithChildren } from 'react';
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
import { formatRoleLabel, getUserRole, hasClerkAuth } from '../lib/auth';

function HeaderAccountControls() {
  if (!hasClerkAuth) {
    return null;
  }

  return (
    <div className="site-account-controls">
      <SignedOut>
        <SignInButton mode="modal">
          <button type="button" className="button button-secondary site-auth-button">
            Sign in
          </button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button type="button" className="button button-primary site-auth-button">
            Create account
          </button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <SignedInHeaderMeta />
      </SignedIn>
    </div>
  );
}

function SignedInHeaderMeta() {
  const { user } = useUser();
  const role = getUserRole(user?.publicMetadata as Record<string, unknown> | undefined);

  return (
    <>
      <NavLink to="/account" className="button button-secondary site-auth-button">
        Account
      </NavLink>
      <span className="site-role-badge">{formatRoleLabel(role)}</span>
      <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: 'site-user-avatar' } }} />
      <SignOutButton>
        <button type="button" className="button button-secondary site-auth-button">
          Sign out
        </button>
      </SignOutButton>
    </>
  );
}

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
        <div className="site-header-right">
          <nav className="site-nav" aria-label="Primary">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/support">Support</NavLink>
            <NavLink to="/feedback">Feedback</NavLink>
            <NavLink to="/data-deletion">Data deletion</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/terms">Terms</NavLink>
          </nav>
          <HeaderAccountControls />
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
