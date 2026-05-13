export function SupportPage() {
  return (
    <div className="page-stack narrow-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Support</p>
        <h2>How to get help with Keen</h2>
        <p>
          Use this page for support and troubleshooting relating to the Keen mobile app, including friendships, groups,
          notifications, availability, and event flows.
        </p>
      </section>

      <section className="grid grid-two">
        <article className="info-card feature-card">
          <p className="section-kicker accent-active">Contact</p>
          <h3>Reach support directly</h3>
          <p>Email: support@keen-mobile-app.com</p>
          <p>Suggested response target: within 2 business days.</p>
        </article>
        <article className="info-card feature-card">
          <p className="section-kicker accent-eat">Bug reports</p>
          <h3>Include useful detail</h3>
          <ul>
            <li>Describe what you were trying to do.</li>
            <li>Include your device model and OS version.</li>
            <li>Attach screenshots if they help explain the issue.</li>
            <li>Mention whether the issue involved events, messages, groups, or availability.</li>
          </ul>
        </article>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-creative">Account deletion</p>
        <p>
          Keen includes in-app controls for account deactivation and permanent account deletion. If you need deletion
          guidance or you cannot access the app, use the instructions at <a href="/data-deletion">/data-deletion</a>{' '}
          or email support directly.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-explore">Common topics</p>
        <div className="faq-list">
          <div>
            <h4>Notifications not arriving</h4>
            <p>Check in-app notification settings and confirm iOS notification permissions are enabled.</p>
          </div>
          <div>
            <h4>Friend requests or group invites missing</h4>
            <p>Open the Friends, Groups, or Messages notification areas and refresh the app before reporting the issue.</p>
          </div>
          <div>
            <h4>Availability or event issues</h4>
            <p>Include the date, time, and whether the item was one-off or recurring when contacting support.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
