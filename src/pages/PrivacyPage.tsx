export function PrivacyPage() {
  return (
    <div className="page-stack narrow-stack">
      <section className="content-card">
        <p className="eyebrow">Privacy</p>
        <h2>Privacy policy</h2>
        <p>
          This is a starter privacy policy page for Keen. Replace this boilerplate with your production legal text before
          submitting the app.
        </p>
      </section>

      <section className="content-card">
        <h3>Information we may process</h3>
        <ul>
          <li>Account details such as name, email address, and profile content.</li>
          <li>Friendship, group, event, messaging, and availability data created in the app.</li>
          <li>Location-related data used to power discovery and proximity features.</li>
          <li>Notification tokens and related preference settings.</li>
        </ul>
      </section>

      <section className="content-card">
        <h3>How the information is used</h3>
        <ul>
          <li>To operate the app and connect users with relevant people, plans, and events.</li>
          <li>To deliver notifications and support requests.</li>
          <li>To improve reliability, security, and product quality.</li>
        </ul>
      </section>

      <section className="content-card">
        <h3>Contact</h3>
        <p>Questions about privacy can be sent to support@keen-mobile-app.com.</p>
      </section>
    </div>
  );
}
