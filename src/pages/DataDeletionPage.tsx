export function DataDeletionPage() {
  return (
    <div className="page-stack narrow-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Data deletion</p>
        <h2>How to delete your Keen account and data</h2>
        <p>
          Keen gives you direct controls inside the app to deactivate your account or permanently delete your account
          and associated data. This page explains the available options and how to request help if needed.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-active">Delete in the app</p>
        <ol className="ordered-list">
          <li>Open Keen and sign in to your account.</li>
          <li>Go to your profile and open account settings.</li>
          <li>Choose either <strong>Deactivate account</strong> or <strong>Delete account</strong>.</li>
          <li>Follow the confirmation steps shown in the app.</li>
        </ol>
        <p className="muted-block">
          Deactivation is intended for users who want to step away without immediately removing their data. Permanent
          deletion is intended for users who want their Keen account and associated personal data removed.
        </p>
      </section>

      <section className="grid grid-two">
        <article className="info-card feature-card">
          <p className="section-kicker accent-eat">What deletion covers</p>
          <ul>
            <li>Account profile details and sign-in association for the Keen account.</li>
            <li>Availability, events, friendships, groups, and other user-generated profile data tied to the account.</li>
            <li>Associated support-side identifiers and app-level notification preferences where applicable.</li>
          </ul>
        </article>
        <article className="info-card feature-card">
          <p className="section-kicker accent-explore">Need help?</p>
          <p>
            If you cannot access the app, or if you need help with deletion, contact{' '}
            <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a>.
          </p>
          <p>
            Include the email address connected to your Keen account and state whether you want help with deactivation
            or permanent deletion.
          </p>
        </article>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-creative">Facebook login users</p>
        <p>
          If you used Facebook Login with Keen, the same deletion options apply. You can delete your Keen account from
          within the app or contact support if you cannot sign in.
        </p>
      </section>
    </div>
  );
}
