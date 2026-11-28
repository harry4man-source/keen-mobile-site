import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../lib/clerk';
import { annualSavingGBP, KAYDA_PREMIUM_POLICY, type PremiumPlan, readPremiumState } from '../lib/premium';

const benefits = [
  ['Everything in KAYDA Free', 'Keep everything already included: create plans, discover people and activities, message matches, make bookings and earn KAYDA Points.'],
  ['Earn 2× KAYDA Points', `Earn ${KAYDA_PREMIUM_POLICY.premiumPointsPerPound} points for every £1 spent on eligible attended bookings, compared with ${KAYDA_PREMIUM_POLICY.freePointsPerPound} points on KAYDA Free.`],
  ['Receive 200 bonus points each month', 'Active members receive 200 KAYDA Points every monthly membership cycle, including members billed annually.'],
  ['Be seen sooner in relevant discovery', 'Receive increased visibility while compatibility, availability, preferences, filters and safety remain the primary ranking factors.'],
  ['Personalise your KAYDA experience', 'Unlock additional themes and exclusive avatar options while activity-category colours remain consistent.'],
  ['Understand your social life', 'See enhanced, neutral insights into your plans, activities, connections, booking activity and trends over time.'],
];

const comparison = [
  ['Create and join plans', 'Included', 'Included'],
  ['Discover people and activities', 'Included', 'Included'],
  ['Messaging', 'Included', 'Included'],
  ['Eligible booking rewards', '100 points per £1', '200 points per £1'],
  ['Monthly bonus points', 'Not included', '200 points per month'],
  ['Discovery visibility', 'Standard', 'Prioritised'],
  ['Colour themes', 'Standard theme', 'Additional themes'],
  ['Avatars', 'Standard options', 'Exclusive options'],
  ['Social analytics', 'Basic activity history', 'Enhanced analytics'],
];

const statusMessages = {
  pending: 'Your Premium subscription is pending confirmation.',
  payment_failed: 'Your latest payment could not be confirmed. Premium benefits are not active.',
  expired: 'Your Premium membership has expired.',
  cancelled_active: 'Your membership is cancelled but remains active until the end of the paid period.',
} as const;

export function PremiumPage() {
  const [plan, setPlan] = useState<PremiumPlan>('annual');
  const [notice, setNotice] = useState('');
  const { user } = useUser();
  const membership = readPremiumState(user?.publicMetadata as Record<string, unknown> | undefined);
  const canManage = membership.status === 'active' || membership.status === 'cancelled_active';
  const stateMessage = membership.status in statusMessages
    ? statusMessages[membership.status as keyof typeof statusMessages]
    : null;

  const handleMembershipAction = () => {
    // TODO: Connect this action to the subscription checkout/customer-portal backend.
    setNotice(canManage ? 'Membership management will open here once the billing portal is connected.' : `${plan === 'annual' ? 'Annual' : 'Monthly'} checkout will open here once billing is connected.`);
  };

  return (
    <div className="page-stack premium-page">
      <section className="premium-hero">
        <div>
          <p className="section-kicker">KAYDA Premium</p>
          <h2>Get more from KAYDA</h2>
          <p>Earn rewards faster, personalise your experience and understand more about your social life.</p>
          {canManage ? <p className="premium-status"><strong>Premium {membership.plan ?? ''}</strong>{membership.renewalDate ? ` · Next renewal ${membership.renewalDate}` : ''}</p> : null}
          {stateMessage ? <p className="premium-status" role="status">{stateMessage}</p> : null}
          <div className="premium-actions">
            <button className="button button-primary" type="button" onClick={handleMembershipAction}>{canManage ? 'Manage membership' : 'Start KAYDA Premium'}</button>
            <a className="button button-secondary" href="#compare">Compare memberships</a>
          </div>
          {notice ? <p className="premium-notice" role="status">{notice}</p> : null}
        </div>
        <div className="premium-price-lockup"><span>From</span><strong>£3.99</strong><small>per month</small></div>
      </section>

      <section className="premium-pricing" aria-labelledby="premium-pricing-title">
        <div className="section-heading"><p className="section-kicker">Choose your membership</p><h2 id="premium-pricing-title">Simple, flexible pricing</h2></div>
        <div className="premium-price-grid">
          <button className={`premium-price-card${plan === 'monthly' ? ' is-selected' : ''}`} type="button" onClick={() => setPlan('monthly')} aria-pressed={plan === 'monthly'}>
            <span>Monthly</span><strong>£{KAYDA_PREMIUM_POLICY.monthlyPriceGBP.toFixed(2)}</strong><small>per month</small><p>Flexible monthly membership. Cancel future renewals anytime.</p>
          </button>
          <button className={`premium-price-card premium-price-recommended${plan === 'annual' ? ' is-selected' : ''}`} type="button" onClick={() => setPlan('annual')} aria-pressed={plan === 'annual'}>
            <span className="premium-value-badge">Best value</span><span>Annual</span><strong>£{KAYDA_PREMIUM_POLICY.annualPriceGBP}</strong><small>per year</small><p>Save £{annualSavingGBP.toFixed(2)} compared with paying monthly.</p>
          </button>
        </div>
      </section>

      <section className="premium-benefits"><div className="section-heading"><p className="section-kicker">Premium benefits</p><h2>More for active KAYDA members</h2></div><div className="premium-benefit-grid">{benefits.map(([title, copy], index) => <article className="premium-benefit-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p>{index === 2 ? <small>Monthly bonus points are added while the subscription remains active and in good standing.</small> : null}</article>)}</div></section>

      <section className="premium-comparison" id="compare"><div className="section-heading"><p className="section-kicker">Compare</p><h2>Free versus Premium</h2></div><div className="premium-table-wrap"><table><thead><tr><th>Feature</th><th>KAYDA Free</th><th>KAYDA Premium</th></tr></thead><tbody>{comparison.map(row => <tr key={row[0]}>{row.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div></section>

      <details className="premium-details content-card"><summary>Membership details</summary><ul><li>KAYDA Premium costs £3.99 per month or £36 per year.</li><li>Monthly and annual subscriptions renew automatically unless cancelled.</li><li>Cancel future renewals through the relevant account or app-store subscription settings.</li><li>Benefits continue until the end of the paid billing period after cancellation.</li><li>Monthly bonus points are awarded only while membership remains active and eligible.</li><li>Earned points remain subject to the standard KAYDA Points terms.</li><li>Refunds and billing follow the applicable payment platform and KAYDA subscription terms.</li><li>Material changes to Premium features will be communicated clearly.</li></ul></details>

      <section className="premium-bottom-cta"><p className="section-kicker">Ready when you are</p><h2>Make KAYDA work harder for you.</h2><div className="premium-actions"><button className="button button-ink" type="button" onClick={handleMembershipAction}>{canManage ? 'Manage membership' : 'Start KAYDA Premium'}</button><Link className="button button-cta-secondary" to="/">Continue with KAYDA Free</Link></div></section>
    </div>
  );
}
