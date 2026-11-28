import { Link } from 'react-router-dom';

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c.8 5.7 4.3 9.2 10 10-5.7.8-9.2 4.3-10 10-.8-5.7-4.3-9.2-10-10 5.7-.8 9.2-4.3 10-10Z" />
    </svg>
  );
}

export function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />

        <div className="home-hero-copy">
          <div className="launch-card">
            <div className="launch-rocket">
              <img src="/kayda-k-icon.png" alt="" />
            </div>
            <div className="launch-copy">
              <strong>Launching first in London</strong>
              <p>Be part of our founding community and help to shape the app.</p>
            </div>
          </div>
          <h1 className="kayda-hero-title">
            <span>If “made it out</span>
            <span>the group chat”</span>
            <span className="headline-accent">was an app.</span>
          </h1>
          <p className="home-hero-lead">
            Kayda turns “we should do something” into a real plan. See who’s free, find something nearby,
            and bring your people together—without the endless back-and-forth.
          </p>
          <div className="hero-actions home-hero-actions">
            <Link className="button button-primary button-large" to="/join">
              Get Kayda
            </Link>
            <a className="button button-quiet button-large" href="#how-it-works">
              See how it works
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-faces" aria-hidden="true">
              <span className="face face-one">M</span>
              <span className="face face-two">J</span>
              <span className="face face-three">A</span>
              <span className="face face-four">+</span>
            </div>
            <p>
              <strong>Less planning admin.</strong>
              <span>More “see you there”.</span>
            </p>
          </div>
        </div>

        <div className="product-visual hero-product-stage">
          <div className="hero-k-badge">
            <img src="/kayda-k-icon.png" alt="Kayda colourful K icon" />
          </div>
          <div className="app-screen-hero">
            <img src="/keen-map-screenshot.jpg" alt="Kayda map showing nearby friends across London" />
            <span className="hero-screen-brand" aria-hidden="true">
              <img src="/kayda-wordmark.png" alt="" />
            </span>
          </div>
          <div className="hero-plan-chip">Tonight · 7:30 · Shoreditch</div>
        </div>
      </section>

      <section className="brand-strip" aria-label="Kayda product benefits">
        <span>Find your people</span>
        <img src="/kayda-k-icon.png" alt="" />
        <span>Make a plan</span>
        <img src="/kayda-k-icon.png" alt="" />
        <span>Go do the thing</span>
        <img src="/kayda-k-icon.png" alt="" />
        <span>Be more spontaneous</span>
      </section>

      <section className="home-section intro-section" id="how-it-works">
        <div className="section-heading">
          <p className="section-kicker">Made for real life</p>
          <h2>Making plans, made easy</h2>
        </div>
        <p className="section-intro">
          Kayda gives your social circle one simple place to share availability, discover ideas, and decide
          what’s happening.
        </p>
        <div className="kayda-colour-rhythm" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="bento-grid">
        <article className="bento-card bento-card-large bento-yellow">
          <img className="bento-k-mark" src="/kayda-k-icon.png" alt="" />
          <div className="bento-copy">
            <span className="bento-number">01</span>
            <h3>See who’s up for it.</h3>
            <p>Share when you’re free and instantly spot the friends who match your energy.</p>
          </div>
          <div className="app-screen-frame">
            <img src="/keen-availability-screen.jpg" alt="Kayda availability screen showing when friends are free" loading="lazy" />
          </div>
        </article>

        <article className="bento-card bento-dark">
          <img className="bento-k-mark" src="/kayda-k-icon.png" alt="" />
          <div className="bento-copy">
            <span className="bento-number">02</span>
            <h3>Find your next thing.</h3>
            <p>From a quick coffee to a big night out, discover ideas that fit the moment.</p>
          </div>
          <div className="app-screen-frame app-screen-frame-branded">
            <img src="/keen-discovery-screen.jpg" alt="Kayda discovery screen showing nearby people and matching activities" loading="lazy" />
            <span className="feature-screen-brand" aria-hidden="true">
              <img src="/kayda-wordmark.png" alt="" />
            </span>
          </div>
        </article>

        <article className="bento-card bento-coral">
          <img className="bento-k-mark" src="/kayda-k-icon.png" alt="" />
          <div className="bento-copy">
            <span className="bento-number">03</span>
            <h3>Lock it in.</h3>
            <p>Invite the right people, pick the details, and get everyone out the door.</p>
          </div>
          <div className="app-screen-frame">
            <img src="/keen-events-screen.jpg" alt="Kayda events screen showing an upcoming plan and attendees" loading="lazy" />
          </div>
        </article>
      </section>

      <section className="home-section social-section">
        <div className="social-photo-grid social-photo-generated">
          <img
            src="/keen-activity-mosaic.png"
            alt="A photo mosaic of happy adults at a pub, playing padel, taking a pottery class, hiking, dining at a restaurant, and laughing at a comedy show"
            loading="lazy"
          />
          <div className="mosaic-wordmark" aria-hidden="true">
            <img src="/kayda-wordmark.png" alt="" />
          </div>
        </div>
        <div className="social-art" aria-hidden="true">
          <div className="social-ring social-ring-one" />
          <div className="social-ring social-ring-two" />
          <span className="social-person person-one">M</span>
          <span className="social-person person-two">J</span>
          <span className="social-person person-three">A</span>
          <span className="social-person person-four">K</span>
          <div className="social-center">
            <img src="/kayda-k-icon.png" alt="" />
          </div>
          <span className="social-bubble bubble-one">Coffee?</span>
          <span className="social-bubble bubble-two">I’m keen!</span>
        </div>
        <div className="social-copy">
          <p className="section-kicker">Human by design</p>
          <h2>Technology that gets you off technology.</h2>
          <p>
            Kayda isn’t another feed to scroll. It’s a small nudge toward the people, places, and experiences
            that make life feel fuller.
          </p>
          <Link to="/privacy" className="text-link">
            How we keep Kayda safe
          </Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-spark cta-spark-one"><SparkIcon /></div>
        <div className="cta-spark cta-spark-two"><SparkIcon /></div>
        <img className="cta-wordmark" src="/kayda-wordmark.png" alt="Kayda" />
        <p className="section-kicker">Your next plan starts here</p>
        <h2>See you Kayda?</h2>
        <p>Help shape a more spontaneous way to spend time with your favourite people.</p>
        <div className="hero-actions">
          <Link className="button button-ink button-large" to="/join">
            Get Kayda
          </Link>
          <Link className="button button-cta-secondary button-large" to="/support">
            Talk to the team
          </Link>
        </div>
      </section>
    </div>
  );
}
