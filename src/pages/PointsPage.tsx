import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KEEN_POINTS_POLICY } from '../lib/points';

function PointsIllustration() {
  return (
    <div className="points-illustration" aria-hidden="true">
      <span className="points-coin points-coin-one">K</span>
      <span className="points-coin points-coin-two">+</span>
      <span className="points-coin points-coin-three">★</span>
    </div>
  );
}

export function PointsPage() {
  const [inviteNotice, setInviteNotice] = useState('');

  const handleInvite = () => {
    // TODO: Connect to the authenticated app referral/invite flow when its public web entry point is available.
    setInviteNotice('Friend invitations will open here once the KEEN referral flow is connected.');
  };

  return (
    <div className="page-stack points-page">
      <section className="points-hero">
        <div>
          <p className="section-kicker">Rewards that lead to more plans</p>
          <h2>KEEN Points</h2>
          <p>Book experiences through KEEN, earn points and unlock savings on future plans.</p>
        </div>
        <PointsIllustration />
      </section>

      <section className="points-how" aria-labelledby="points-how-title">
        <div className="section-heading"><p className="section-kicker">How it works</p><h2 id="points-how-title">Book. Attend. Reward yourself.</h2></div>
        <ol className="points-steps">
          <li><span>01</span><div><h3>Book through KEEN</h3><p>Make an eligible booking through the app.</p></div></li>
          <li><span>02</span><div><h3>Attend your booking</h3><p>Points are added after the booking is completed and any cancellation period has passed.</p></div></li>
          <li><span>03</span><div><h3>Use your points</h3><p>Redeem points against eligible future bookings and KEEN rewards.</p></div></li>
        </ol>
      </section>

      <section className="points-rates" aria-labelledby="points-rates-title">
        <div className="section-heading"><p className="section-kicker">Earning rates</p><h2 id="points-rates-title">Every booking earns</h2></div>
        <div className="points-rate-grid">
          <article className="points-rate-card points-rate-free">
            <p className="section-kicker">KEEN Free</p>
            <strong>{KEEN_POINTS_POLICY.freePointsPerPound}</strong><span>KEEN Points for every £1</span>
            <p>Points are based on the final amount paid after discounts and are awarded after you attend.</p>
          </article>
          <article className="points-rate-card points-rate-premium">
            <span className="points-rate-badge">2× points</span>
            <p className="section-kicker">KEEN Premium</p>
            <strong>{KEEN_POINTS_POLICY.premiumPointsPerPound}</strong><span>KEEN Points for every £1</span>
            <p>Premium members earn twice as many points on eligible bookings, helping them reach rewards faster.</p>
            <Link className="button button-primary" to="/premium">Explore KEEN Premium</Link>
          </article>
        </div>
      </section>

      <section className="points-referral">
        <div>
          <p className="section-kicker">Share KEEN</p>
          <h2>Invite friends. Earn together.</h2>
          <p>You and your friend each receive <strong>{KEEN_POINTS_POLICY.referralRewardReferrer} KEEN Points</strong> after they complete their first eligible attended booking.</p>
          <small>Their booking must meet the minimum eligible booking value and must not be cancelled or refunded.</small>
          <button className="button button-ink" type="button" onClick={handleInvite}>Invite a friend</button>
          {inviteNotice ? <p className="points-notice" role="status">{inviteNotice}</p> : null}
        </div>
        <div className="points-referral-pair" aria-label={`${KEEN_POINTS_POLICY.referralRewardReferrer} points for you and ${KEEN_POINTS_POLICY.referralRewardFriend} points for your friend`}>
          <span><strong>+{KEEN_POINTS_POLICY.referralRewardReferrer}</strong>You</span>
          <i>+</i>
          <span><strong>+{KEEN_POINTS_POLICY.referralRewardFriend}</strong>Your friend</span>
        </div>
      </section>

      <details className="points-details content-card">
        <summary>Things to know</summary>
        <ul><li>Points are awarded only on eligible bookings made through KEEN.</li><li>Points are calculated from the final amount paid after discounts.</li><li>Cancelled, refunded or missed bookings do not earn points.</li><li>Referral points arrive after the referred friend completes their first eligible attended booking.</li><li>Points cannot be exchanged for cash or transferred.</li><li>The points needed for a reward may vary.</li><li>Promotions may provide additional or bonus points.</li><li>KEEN may reverse points following refunds, fraud or account misuse.</li></ul>
      </details>
    </div>
  );
}
