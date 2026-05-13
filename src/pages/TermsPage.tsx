export function TermsPage() {
  return (
    <div className="page-stack narrow-stack">
      <section className="content-card hero-subcard">
        <p className="eyebrow">Terms</p>
        <h2>Terms of use</h2>
        <p>
          This is starter terms content for Keen. Replace it with final legal text before production launch.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-eat">Acceptable use</p>
        <ul>
          <li>Use the service lawfully and respectfully.</li>
          <li>Do not harass, impersonate, or abuse other users.</li>
          <li>Do not attempt to interfere with the service or bypass access controls.</li>
        </ul>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-active">Accounts and content</p>
        <p>
          You are responsible for the accuracy of your profile information, availability, event details, and other content
          you publish through the service.
        </p>
      </section>

      <section className="content-card">
        <p className="section-kicker accent-explore">Contact</p>
        <p>Questions about these terms can be sent to support@keen-mobile-app.com.</p>
      </section>
    </div>
  );
}
