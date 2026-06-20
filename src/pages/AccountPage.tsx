import { RedirectToSignIn, SignedIn, SignedOut, UserProfile, useUser } from '@clerk/clerk-react';
import { formatRoleLabel, getUserRole, hasClerkAuth } from '../lib/auth';

function AccountSummary() {
  const { user } = useUser();

  if (!user) {
    return null;
  }

  const role = getUserRole(user.publicMetadata as Record<string, unknown> | undefined);

  return (
    <section className="content-card account-summary-card">
      <p className="section-kicker accent-active">Account</p>
      <div className="account-summary-grid">
        <div>
          <h2>Manage your Keen website account</h2>
          <p>
            Update your profile, email addresses, password, and connected sign-in methods here.
          </p>
        </div>
        <div className="account-role-panel" aria-label="Account role">
          <span className="account-role-label">Role</span>
          <strong>{formatRoleLabel(role)}</strong>
          <p>
            Admin access can be driven from Clerk metadata. Set <code>publicMetadata.role</code> to values such as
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
        <section className="content-card account-profile-card">
          <UserProfile routing="path" path="/account" />
        </section>
      </SignedIn>
    </div>
  );
}
