export function PrivacyPage() {
  return (
    <div className="page-stack narrow-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Privacy</p>
        <h2>Privacy policy</h2>
        <p>
          This page summarises the kinds of data Keen processes in order to provide profile, social discovery,
          messaging, group, event, and availability features. For support or deletion help, contact{' '}
          <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a>.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-active">Information collected</p>
        <ul>
          <li>Account details such as name, email address, and profile content.</li>
          <li>Friendship, group, event, messaging, and availability data created in the app.</li>
          <li>Location-related data used to power discovery and proximity features.</li>
          <li>Notification tokens and user preference settings.</li>
        </ul>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-explore">How it is used</p>
        <ul>
          <li>To operate Keen and connect users with relevant people, plans, and events.</li>
          <li>To deliver notifications and respond to support requests.</li>
          <li>To improve reliability, security, and product quality.</li>
        </ul>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-creative">Deletion and account control</p>
        <p>
          Keen provides in-app options to deactivate your account or permanently delete your account and associated
          data. You can also review the public deletion instructions at <a href="/data-deletion">/data-deletion</a>.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-eat">Questions</p>
        <p>Privacy-related questions can be sent to support@keen-mobile-app.com.</p>
      </section>
    </div>
  );
}
