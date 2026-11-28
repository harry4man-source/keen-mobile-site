import { Link } from 'react-router-dom';
import { RedirectToSignIn, SignedIn, SignedOut, UserProfile, useUser } from '../lib/clerk';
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
          <h2>Manage your Kayda website account</h2>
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
          {/* <span className="account-role-label">Role</span> */}
          <strong>{formatRoleLabel(role)}</strong>
          <p>
            Your account gives you access to Kayda website sign-in, profile settings, password management, and
            connected login methods.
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
            <h3>Manage your details</h3>
            <p>
              Use these account sections to update your personal details and review the sign-in options connected
              to your Kayda website account.
            </p>
            <div className="account-sidebar-list">
              <div className="account-sidebar-item">
                <strong>Profile</strong>
                <span>Name, profile image, email addresses, and the core details shown on your account.</span>
              </div>
              <div className="account-sidebar-item">
                <strong>Security</strong>
                <span>Password, device sessions, and the sign-in methods connected to your account.</span>
              </div>
              <Link className="account-sidebar-item" to="/premium">
                <strong>KAYDA Premium</strong>
                <span>Compare memberships and manage Premium billing when available.</span>
              </Link>
              <Link className="account-sidebar-item" to="/points">
                <strong>KAYDA Points</strong>
                <span>See how booking and referral rewards work.</span>
              </Link>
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
