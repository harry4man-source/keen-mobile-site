import { RedirectToSignIn, SignedIn, SignedOut, UserProfile, useUser } from '@clerk/clerk-react';
import { formatRoleLabel, getUserRole, hasClerkAuth } from '../lib/auth';

function AccountSummary() {
  const { user } = useUser();

  if (!user) {
    return null;
  }

  const role = getUserRole(user.publicMetadata as Record<string, unknown> | undefined);
  const primaryEmail = user.primaryEmailAddress?.emailAddress ?? 'No primary email';
  const joinedAt = user.createdAt
    ? new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(user.createdAt)
    : null;

  return (
    <section className="content-card account-summary-card">
      <div className="account-summary-grid">
        <div className="account-summary-main">
          <p className="section-kicker accent-active">Account</p>
          <h2>Manage your Keen website account</h2>
          <p>
            Update your profile, email addresses, password, and connected sign-in methods from one place.
          </p>
          <div className="account-meta-row">
            <div className="account-meta-pill">
              <span>Email</span>
              <strong>{primaryEmail}</strong>
            </div>
            {joinedAt ? (
              <div className="account-meta-pill">
                <span>Joined</span>
                <strong>{joinedAt}</strong>
              </div>
            ) : null}
          </div>
        </div>
        <div className="account-role-panel" aria-label="Account role">
          <span className="account-role-label">Role</span>
          <strong>{formatRoleLabel(role)}</strong>
          <p>
            Admin access is driven from Clerk metadata. Set <code>publicMetadata.role</code> to values such as
            <code> admin</code> or <code>standard</code>.
          </p>
        </div>
      </div>
    </section>
  );
}

function AccountUnavailable() {
  return (
    <section className="content-card account-empty-card">
      <p className="section-kicker">Authentication</p>
      <h2>Account tools are unavailable right now</h2>
      <p>
        This website needs a Clerk publishable key before account sign-in and account management can be used.
      </p>
      <p className="field-help">
        Add <code>VITE_CLERK_PUBLISHABLE_KEY</code> to the website environment before building.
      </p>
    </section>
  );
}

export function AccountPage() {
  if (!hasClerkAuth) {
    return <AccountUnavailable />;
  }

  return (
    <div className="page-stack">
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <AccountSummary />
        <div className="account-management-grid">
          <section className="content-card account-sidebar-card">
            <p className="section-kicker">Sections</p>
            <h3>Profile and security</h3>
            <p>
              Use the account tools here to manage your details, connected sign-in methods, and password settings.
            </p>
            <div className="account-sidebar-list">
              <div className="account-sidebar-item">
                <strong>Profile</strong>
                <span>Image, name, and core account details.</span>
              </div>
              <div className="account-sidebar-item">
                <strong>Security</strong>
                <span>Email addresses, password, and linked sign-in methods.</span>
              </div>
            </div>
          </section>
          <section className="content-card account-profile-card">
            <UserProfile routing="path" path="/account" />
          </section>
        </div>
      </SignedIn>
    </div>
  );
}
