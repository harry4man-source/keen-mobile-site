import { Link } from 'react-router-dom';

export function PrivacyPage() {
  return (
    <div className="page-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Privacy & Safety</p>
        <h2>Your choices, your control.</h2>
        <p>
          KAYDA is designed with privacy and safety in mind. This page explains how your data is handled and what controls you have.
        </p>
      </section>

      {/* Privacy Policy */}
      <section className="content-card">
        <p className="section-kicker">Privacy Policy</p>
        <h3>How we handle your data</h3>
        <p>
          KAYDA collects information necessary to provide our services, including your profile details, location data for discovery features,
          and information about your plans, availability, and connections.
        </p>
        <p>This data is used to:</p>
        <ul>
          <li>Operate KAYDA and connect you with relevant people, plans, and events</li>
          <li>Deliver notifications and support</li>
          <li>Improve reliability, security, and product quality</li>
        </ul>
        {/* TODO: Legal Review - Add link to full legal privacy policy once finalized */}
        <p>
          <em>For more details, please contact <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a></em>
        </p>
      </section>

      {/* Location Sharing */}
      <section className="content-card">
        <p className="section-kicker">Location Sharing</p>
        <h3>You're in control</h3>
        <p>
          KAYDA uses location data to help you discover nearby events and connect with people. Location sharing is:
        </p>
        <ul>
          <li><strong>Optional</strong> — You choose whether to share your location</li>
          <li><strong>Controlled</strong> — You can enable or disable it at any time in your settings</li>
          <li><strong>Precise</strong> — You decide the precision level (approximate vs exact)</li>
          <li><strong>Time-limited</strong> — You can set availability windows or pause sharing</li>
        </ul>
        <p>KAYDA never sells your location data. It's only used within the app to help you make plans.</p>
      </section>

      {/* Community & Reporting */}
      <section className="content-card">
        <p className="section-kicker">Community Expectations & Reporting</p>
        <h3>Keep it respectful</h3>
        <p>KAYDA is a community platform. We expect users to interact respectfully. If you encounter inappropriate behaviour:</p>
        <ul>
          <li><strong>Report it</strong> — Use the report feature on any profile, message, or plan</li>
          <li><strong>Block users</strong> — You can block someone to prevent contact</li>
          <li><strong>Contact support</strong> — Email us at <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a> with details</li>
        </ul>
        {/* TODO: Legal Review - Community standards and moderation policy */}
        <p>We take reports seriously and aim to respond within 48 hours.</p>
      </section>

      {/* Notification Control */}
      <section className="content-card">
        <p className="section-kicker">Notification Control</p>
        <h3>Customize what you receive</h3>
        <p>You have full control over notifications in your KAYDA settings:</p>
        <ul>
          <li>Choose which notification types you want to receive</li>
          <li>Set quiet hours or do-not-disturb schedules</li>
          <li>Disable notifications for specific users or plans</li>
        </ul>
      </section>

      {/* Account Deletion */}
      <section className="content-card">
        <p className="section-kicker">Account Deletion</p>
        <h3>Delete your account anytime</h3>
        <p>
          You can permanently delete your KAYDA account and associated data from within the app. For more information or if you need help,
          see the <Link to="/data-deletion">account deletion page</Link>.
        </p>
      </section>

      {/* Contact */}
      <section className="content-card">
        <p className="section-kicker">Privacy Questions</p>
        <h3>Get in touch</h3>
        <p>
          Have questions about privacy or data? Email us at{' '}
          <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a>. We aim to respond within 48 hours.
        </p>
      </section>
    </div>
  );
}
