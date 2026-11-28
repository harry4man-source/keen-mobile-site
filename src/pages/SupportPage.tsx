import { Link } from 'react-router-dom';

export function SupportPage() {
  return (
    <div className="page-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Support</p>
        <h2>How to get help with KAYDA</h2>
        <p>Find answers to common questions, report issues, or contact our support team. We aim to get back within 48 hours.</p>
      </section>

      <section className="support-categories">
        <article className="support-category-card">
          <h3>Account & Sign-up</h3>
          <p>Getting started with KAYDA, sign-in issues, or account settings.</p>
          <ul>
            <li>Creating your account</li>
            <li>Signing in and password reset</li>
            <li>Profile setup</li>
            <li>Account settings</li>
          </ul>
          <Link className="button button-primary" to="/feedback">
            Ask a question
          </Link>
        </article>

        <article className="support-category-card">
          <h3>Availability & Planning</h3>
          <p>Questions about making plans, availability, events, and groups.</p>
          <ul>
            <li>Setting your availability</li>
            <li>Creating or joining plans</li>
            <li>Managing groups</li>
            <li>Event features</li>
          </ul>
          <Link className="button button-primary" to="/feedback">
            Ask a question
          </Link>
        </article>

        <article className="support-category-card">
          <h3>Notifications & Messaging</h3>
          <p>Issues with notifications, messages, or communication features.</p>
          <ul>
            <li>Notification settings</li>
            <li>Messages not arriving</li>
            <li>Friend requests</li>
            <li>Notification permissions</li>
          </ul>
          <Link className="button button-primary" to="/feedback">
            Ask a question
          </Link>
        </article>

        <article className="support-category-card">
          <h3>Bug Reporting</h3>
          <p>Found something that isn't working? Help us improve.</p>
          <ul>
            <li>App crashes or errors</li>
            <li>Unexpected behaviour</li>
            <li>Performance issues</li>
            <li>Location or privacy concerns</li>
          </ul>
          <Link className="button button-primary" to="/feedback">
            Report a bug
          </Link>
        </article>
      </section>

      <section className="content-card">
        <p className="section-kicker">FAQs</p>
        <h3>Common questions</h3>
        <div className="faq-list">
          <article>
            <h4>How do I show friends when I'm free?</h4>
            <p>Open KAYDA, set your availability, and choose who can see it. Your friends can then spot times that overlap and start a plan.</p>
          </article>
          <article>
            <h4>Can I control who sees my location?</h4>
            <p>Yes. KAYDA is designed around permission-based sharing, so you can manage location and visibility settings from the app.</p>
          </article>
          <article>
            <h4>What should I do if notifications are not arriving?</h4>
            <p>Check that notifications are enabled for KAYDA in your phone settings, then confirm your in-app notification preferences.</p>
          </article>
          <article>
            <h4>How do I report a bug or send feedback?</h4>
            <p>Use the feedback page to describe what happened. Screenshots are helpful if something looked wrong or failed to load.</p>
          </article>
        </div>
      </section>

      <section className="content-card">
        <p className="section-kicker">Can't find your answer?</p>
        <h3>Contact support directly</h3>
        <p>
          Email us at{' '}
          <a href="mailto:support@keen-mobile-app.com">support@keen-mobile-app.com</a> with details about your issue or question. We aim to respond within 48
          hours.
        </p>
        <p style={{ marginTop: '16px' }}>
          <strong>For bug reports:</strong> Include your device model, OS version, and a description of what you were trying to do.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker">Account deletion</p>
        <p>
          You can delete your account and data from within the app settings. For more information or if you need help, see the{' '}
          <Link to="/data-deletion">account deletion page</Link>.
        </p>
      </section>
    </div>
  );
}
