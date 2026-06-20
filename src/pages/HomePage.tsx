import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-card hero-card-home">
        <div className="hero-copy">
          <p className="eyebrow">Plan less. Do more.</p>
          <h2>Support and trust information for the Keen app.</h2>
          <p className="lead">
            Keen is built for spontaneous plans, events, and shared availability. This site is the public home for app support,
            privacy, and key links used in App Store listing.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/support">
              Open support
            </Link>
            <Link className="button button-secondary" to="/feedback">
              Send feedback
            </Link>
          </div>
        </div>
        <div className="hero-panel hero-panel-showcase">
          <div className="showcase-card showcase-card-primary">
            <span>Support URL</span>
            <strong>keen-mobile-app.com/support</strong>
            <p>App Store support destination for users who need help with invites, availability, notifications, and events.</p>
          </div>
          <div className="showcase-grid">
            <div className="mini-card accent-explore">
              <span>People</span>
              <strong>Live connections</strong>
            </div>
            <div className="mini-card accent-active">
              <span>Availability</span>
              <strong>Current and scheduled</strong>
            </div>
            <div className="mini-card accent-eat">
              <span>Events</span>
              <strong>One-off and recurring</strong>
            </div>
            <div className="mini-card accent-creative">
              <span>Trust</span>
              <strong>Privacy and terms</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-three grid-home-features">
        <article className="info-card feature-card">
          <p className="section-kicker accent-active">Support</p>
          <h3>Help users quickly</h3>
          <p>Simple support instructions, bug-report guidance, and contact details tailored for App Store review and real users.</p>
          <Link to="/support">View support</Link>
        </article>
        <article className="info-card feature-card">
          <p className="section-kicker accent-eat">Feedback</p>
          <h3>Collect structured product signals</h3>
          <p>Gather feature feedback, open comments, and bug reports from testers through a dedicated public form.</p>
          <Link to="/feedback">Open feedback form</Link>
        </article>
        <article className="info-card feature-card">
          <p className="section-kicker accent-explore">Privacy</p>
          <h3>Cover core data use</h3>
          <p>Explain how Keen handles profile content, location-aware features, messaging, and notification preferences.</p>
          <Link to="/privacy">View privacy</Link>
        </article>
        <article className="info-card feature-card">
          <p className="section-kicker accent-eat">Terms</p>
          <h3>Set expectations clearly</h3>
          <p>Define acceptable use, account responsibilities, and how the service should be used respectfully.</p>
          <Link to="/terms">View terms</Link>
        </article>
      </section>

      <section className="grid grid-two">
        <article className="content-card">
          <p className="section-kicker accent-creative">Why this site exists</p>
          <h3>One public place for trust and support.</h3>
          <p>
            The mobile app is where the product lives. This site keeps the public-facing information lightweight, stable, and easy to
            link from the App Store and future marketing channels.
          </p>
        </article>
        <article className="content-card">
          <p className="section-kicker accent-explore">Primary links</p>
          <div className="link-list">
            <Link to="/support">Support page</Link>
            <Link to="/feedback">Feedback form</Link>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
          </div>
        </article>
      </section>
    </div>
  );
}
