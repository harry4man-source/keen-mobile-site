export function CareersPage() {
  return (
    <div className="page-stack careers-page">
      <section className="careers-hero">
        <div>
          <p className="section-kicker">Careers</p>
          <h2>Build the future of spontaneous social life.</h2>
          <p>
            Kayda is growing carefully. We are not hiring for specific roles right now, but we are always open to
            hearing from exceptional people who care about consumer products, thoughtful technology, and getting
            people back into the real world.
          </p>
          <a
            className="button button-primary"
            href="mailto:careers@keen-mobile-app.com?subject=Exceptional%20talent%20application"
          >
            Apply here
          </a>
        </div>
      </section>

      <section className="grid grid-three careers-values">
        <article className="content-card">
          <p className="section-kicker">Product taste</p>
          <h3>Small details, big feeling.</h3>
          <p>
            We care about products that feel obvious once they exist: simple, warm, reliable, and useful in real life.
          </p>
        </article>
        <article className="content-card">
          <p className="section-kicker">Customer empathy</p>
          <h3>Built around people.</h3>
          <p>
            Kayda is for friends making plans, venues welcoming groups, and communities becoming easier to join.
          </p>
        </article>
        <article className="content-card">
          <p className="section-kicker">High agency</p>
          <h3>Bring momentum.</h3>
          <p>
            If you can spot what matters, move quickly, and make the team sharper, we would be glad to hear from you.
          </p>
        </article>
      </section>
    </div>
  );
}
