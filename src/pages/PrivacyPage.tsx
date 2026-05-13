export function PrivacyPage() {
  return (
    <div className="page-stack narrow-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Privacy</p>
        <h2>Privacy policy</h2>
        <p>
          This is a starter privacy page for Keen. Replace the content below with your final legal copy before public launch.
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
        <p className="section-kicker accent-creative">Questions</p>
        <p>Privacy-related questions can be sent to support@keen-mobile-app.com.</p>
      </section>
    </div>
  );
}
