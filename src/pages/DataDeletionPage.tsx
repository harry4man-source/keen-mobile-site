export function DataDeletionPage() {
  return (
    <div className="page-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Account</p>
        <h2>Delete your account and data</h2>
        <p>
          You have complete control over your KAYDA account. This page explains how to delete your account and what data is removed.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker">Delete from the app</p>
        <h3>Fastest way to delete</h3>
        <p>The easiest way to delete your account is directly from within KAYDA:</p>
        <ol className="ordered-list">
          <li>Open KAYDA and sign in to your account</li>
          <li>Go to your profile and open account settings</li>
          <li>Choose <strong>Delete account</strong></li>
          <li>Follow the confirmation steps</li>
        </ol>
        <p style={{ marginTop: '16px', fontSize: '14px', color: 'var(--muted)' }}>
          This is the quickest and most straightforward way to delete your account.
        </p>
      </section>

      <section className="support-categories">
        <article className="support-category-card">
          <h3>What gets deleted</h3>
          <ul>
            <li>Your account profile and sign-in details</li>
            <li>Availability, events, and plans you created</li>
            <li>Friendships, groups, and connections</li>
            <li>Messages and chats</li>
            <li>Location history and preferences</li>
            <li>Notification settings and contact information</li>
          </ul>
          <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--muted)' }}>
            All personal data associated with your account is permanently removed.
          </p>
        </article>

        <article className="support-category-card">
          <h3>Can't access the app?</h3>
          <p>If you can't sign in or can't delete your account from the app:</p>
          <p style={{ marginTop: '12px' }}>
            Email <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a> with:
          </p>
          <ul>
            <li>The email address connected to your KAYDA account</li>
            <li>A request to delete your account and data</li>
          </ul>
          <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--muted)' }}>
            We aim to complete deletion requests within 48 hours.
          </p>
        </article>
      </section>

      <section className="content-card">
        <p className="section-kicker">Deactivation vs Deletion</p>
        <h3>What's the difference?</h3>
        <p>
          <strong>Deactivation</strong> temporarily disables your account. You can reactivate it later if you change your mind.
        </p>
        <p style={{ marginTop: '12px' }}>
          <strong>Deletion</strong> is permanent. Your account and all associated data are removed and cannot be recovered.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker">Legal data retention</p>
        {/* TODO: Legal Review - Confirm any retention requirements before public launch */}
        <p>
          In some cases, we may retain limited information for legal compliance or to prevent fraud. This will be described in our full
          privacy policy. For details, contact <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a>.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker">Still have questions?</p>
        <p>
          If you have any questions about account deletion, email us at{' '}
          <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a>. We're happy to help.
        </p>
      </section>
    </div>
  );
}
