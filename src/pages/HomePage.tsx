import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Plan less. Do more.</p>
          <h2>Support, trust, and product information for Keen.</h2>
          <p className="lead">
            Use this site for app support, privacy information, terms, and key links required for App Store listing.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/support">
              Get support
            </Link>
            <Link className="button button-secondary" to="/privacy">
              View privacy policy
            </Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="stat-card">
            <span>App Store Support URL</span>
            <strong>keen-mobile-app.com/support</strong>
          </div>
          <div className="stat-card">
            <span>Marketing URL</span>
            <strong>keen-mobile-app.com</strong>
          </div>
        </div>
      </section>

      <section className="grid grid-three">
        <article className="info-card">
          <h3>Support</h3>
          <p>Answers to common questions, bug reporting instructions, and contact details.</p>
          <Link to="/support">Open support</Link>
        </article>
        <article className="info-card">
          <h3>Privacy</h3>
          <p>How Keen handles account data, location data, and notifications.</p>
          <Link to="/privacy">Open privacy</Link>
        </article>
        <article className="info-card">
          <h3>Terms</h3>
          <p>Usage expectations, acceptable behaviour, and service conditions.</p>
          <Link to="/terms">Open terms</Link>
        </article>
      </section>
    </div>
  );
}
