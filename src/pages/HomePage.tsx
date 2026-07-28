import { Link } from 'react-router-dom';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c.8 5.7 4.3 9.2 10 10-5.7.8-9.2 4.3-10 10-.8-5.7-4.3-9.2-10-10 5.7-.8 9.2-4.3 10-10Z" />
    </svg>
  );
}

function RocketLaunchIcon() {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="Cartoon rocket launching">
      <path className="rocket-cloud" d="M14 96c0-8 7-14 15-13 3-10 16-14 24-7 7-8 21-4 22 7 10-2 19 5 19 15H14v-2Z" />
      <path className="rocket-flame rocket-flame-outer" d="M57 81c7 8 7 20 0 30-7-10-7-22 0-30Z" />
      <path className="rocket-flame rocket-flame-inner" d="M57 85c4 6 4 13 0 19-4-6-4-13 0-19Z" />
      <g className="rocket-body">
        <path d="M41 68c2-22 8-38 16-47 9 9 15 25 17 47L57 83 41 68Z" />
        <path className="rocket-window" d="M57 36a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z" />
        <path className="rocket-fin" d="M42 60 29 75l14-2M72 60l13 15-14-2" />
        <path className="rocket-stripe" d="M44 61h27" />
      </g>
      <path className="rocket-star" d="m91 23 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM24 35l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5 1.5-4Z" />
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
              <RocketLaunchIcon />
            </div>
            <div className="launch-copy">
              <strong>Launching first in London</strong>
              <p>Be part of our founding community and help to shape the app.</p>
            </div>
          </div>
          <h2>
            <span className="headline-main">Less screen time, more</span>
            <span className="headline-accent">KEEN time</span>
          </h2>
          <p className="home-hero-lead">
            Keen turns “we should do something” into a real plan. See who’s free, find something nearby,
            and bring your people together—without the endless back-and-forth.
          </p>
          <div className="hero-actions home-hero-actions">
            <Link className="button button-primary button-large" to="/join">
              Get Keen
              <ArrowIcon />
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

        <div className="product-visual app-screen-hero">
          <img src="/keen-map-screenshot.jpg" alt="Keen map showing nearby friends across London" />
        </div>
      </section>

      <section className="brand-strip" aria-label="Keen product benefits">
        <span>Find your people</span>
        <i>✦</i>
        <span>Make a plan</span>
        <i>✦</i>
        <span>Go do the thing</span>
        <i>✦</i>
        <span>Be more spontaneous</span>
      </section>

      <section className="home-section intro-section" id="how-it-works">
        <div className="section-heading">
          <p className="section-kicker">Made for real life</p>
          <h2>Making plans, made easy</h2>
        </div>
        <p className="section-intro">
          Keen gives your social circle one simple place to share availability, discover ideas, and decide
          what’s happening.
        </p>
      </section>

      <section className="bento-grid">
        <article className="bento-card bento-card-large bento-yellow">
          <div className="bento-copy">
            <span className="bento-number">01</span>
            <h3>See who’s up for it.</h3>
            <p>Share when you’re free and instantly spot the friends who match your energy.</p>
          </div>
          <div className="app-screen-frame">
            <img src="/keen-availability-screen.jpg" alt="Keen availability screen showing when friends are free" loading="lazy" />
          </div>
        </article>

        <article className="bento-card bento-dark">
          <div className="bento-copy">
            <span className="bento-number">02</span>
            <h3>Find your next thing.</h3>
            <p>From a quick coffee to a big night out, discover ideas that fit the moment.</p>
          </div>
          <div className="app-screen-frame">
            <img src="/keen-discovery-screen.jpg" alt="Keen discovery screen showing nearby people and matching activities" loading="lazy" />
          </div>
        </article>

        <article className="bento-card bento-coral">
          <div className="bento-copy">
            <span className="bento-number">03</span>
            <h3>Lock it in.</h3>
            <p>Invite the right people, pick the details, and get everyone out the door.</p>
          </div>
          <div className="app-screen-frame">
            <img src="/keen-events-screen.jpg" alt="Keen events screen showing an upcoming plan and attendees" loading="lazy" />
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
        </div>
        <div className="social-art" aria-hidden="true">
          <div className="social-ring social-ring-one" />
          <div className="social-ring social-ring-two" />
          <span className="social-person person-one">M</span>
          <span className="social-person person-two">J</span>
          <span className="social-person person-three">A</span>
          <span className="social-person person-four">K</span>
          <div className="social-center">
            <span>Keen</span>
          </div>
          <span className="social-bubble bubble-one">Coffee?</span>
          <span className="social-bubble bubble-two">I’m keen!</span>
        </div>
        <div className="social-copy">
          <p className="section-kicker">Human by design</p>
          <h2>Technology that gets you off technology.</h2>
          <p>
            Keen isn’t another feed to scroll. It’s a small nudge toward the people, places, and experiences
            that make life feel fuller.
          </p>
          <Link to="/privacy" className="text-link">
            How we keep Keen safe <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-spark cta-spark-one"><SparkIcon /></div>
        <div className="cta-spark cta-spark-two"><SparkIcon /></div>
        <p className="section-kicker">Your next plan starts here</p>
        <h2>So, what are you keen for?</h2>
        <p>Help shape a more spontaneous way to spend time with your favourite people.</p>
        <div className="hero-actions">
          <Link className="button button-ink button-large" to="/join">
            Get Keen <ArrowIcon />
          </Link>
          <Link className="button button-cta-secondary button-large" to="/support">
            Talk to the team
          </Link>
        </div>
      </section>
    </div>
  );
}
