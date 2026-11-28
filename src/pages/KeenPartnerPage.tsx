import { Link } from 'react-router-dom';

export function KaydaPartnerPage() {
  return (
    <div className="page-stack">
      <section className="hero-card hero-card-partner">
        <div className="hero-copy">
          <p className="eyebrow">Partner with Kayda</p>
          <h2>Grow your network through integrated events and availability.</h2>
          <p className="lead">
            Kayda provides partners with opportunities to integrate with our platform, reach new audiences, and build meaningful connections. We're looking for strategic partnerships that align with our mission of making spontaneous planning effortless.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:partners@keen-mobile-app.com">
              Get in touch
            </a>
            <Link className="button button-secondary" to="/">
              Back to home
            </Link>
          </div>
        </div>
        <div className="hero-panel hero-panel-showcase">
          <div className="showcase-card showcase-card-primary">
            <span>Partnership</span>
            <strong>Strategic Growth</strong>
            <p>Collaborate with Kayda to expand reach and create value for our mutual audiences.</p>
          </div>
          <div className="showcase-grid">
            <div className="mini-card accent-explore">
              <span>Integrations</span>
              <strong>Seamless API</strong>
            </div>
            <div className="mini-card accent-active">
              <span>Visibility</span>
              <strong>Featured Placement</strong>
            </div>
            <div className="mini-card accent-eat">
              <span>Support</span>
              <strong>Dedicated Team</strong>
            </div>
            <div className="mini-card accent-creative">
              <span>Growth</span>
              <strong>Mutual Success</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-three grid-partner-features">
        <div className="card">
          <h3>API Integration</h3>
          <p>Access our powerful API to integrate Kayda events and availability into your platform.</p>
        </div>
        <div className="card">
          <h3>Marketing Support</h3>
          <p>Leverage co-marketing opportunities to reach new users and expand your user base.</p>
        </div>
        <div className="card">
          <h3>Revenue Sharing</h3>
          <p>Explore revenue-sharing models that create win-win scenarios for both parties.</p>
        </div>
      </section>
    </div>
  );
}
