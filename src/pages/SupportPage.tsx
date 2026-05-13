export function SupportPage() {
  return (
    <div className="page-stack narrow-stack">
      <section className="content-card">
        <p className="eyebrow">Support</p>
        <h2>How to get help with Keen</h2>
        <p>
          If you are having trouble with the app, account access, invitations, notifications, or availability settings,
          use the details below.
        </p>
      </section>

      <section className="grid grid-two">
        <article className="info-card">
          <h3>Contact support</h3>
          <p>Email: support@keen-mobile-app.com</p>
          <p>Suggested response target: within 2 business days.</p>
        </article>
        <article className="info-card">
          <h3>When reporting a bug</h3>
          <ul>
            <li>Describe what you were trying to do.</li>
            <li>Include your device model and OS version.</li>
            <li>Include screenshots if helpful.</li>
            <li>Mention whether the issue happened on mobile app or backend-driven feature.</li>
          </ul>
        </article>
      </section>

      <section className="content-card">
        <h3>Common topics</h3>
        <div className="faq-list">
          <div>
            <h4>Notifications not arriving</h4>
            <p>Check the in-app notification settings and confirm push permissions are enabled in iOS settings.</p>
          </div>
          <div>
            <h4>Friend requests or invites missing</h4>
            <p>Open the relevant Friends, Groups, or Messages notification areas and refresh the app.</p>
          </div>
          <div>
            <h4>Availability or event issues</h4>
            <p>Include the date, time, and whether the item is one-off or recurring when contacting support.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
