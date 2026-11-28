import { useState } from 'react';
import './PartnerPortal.css';

interface BusinessType {
  id: string;
  title: string;
  color: string;
  icon: string;
  desc: string;
  pricing: string[];
}

const businessTypes: BusinessType[] = [
  {
    id: 'food-drink',
    title: 'Food and drink',
    color: '#FF6600',
    icon: '🍽️',
    desc: 'Restaurants, cafés, bars and food-led venues.',
    pricing: [
      'No charge for ordinary visibility',
      'From £3 per verified group visit',
      'Monthly cap agreed before launch',
      'Simple offer setup and review'
    ]
  },
  {
    id: 'live-entertainment',
    title: 'Live entertainment and ticketed events',
    color: '#B70F12',
    icon: '🎟️',
    desc: 'Music, comedy, ticketed nights and live shows.',
    pricing: [
      'No charge for ordinary visibility',
      'From 5%–10% of verified ticket value',
      'Monthly cap agreed before launch',
      'Built for live venues and event operators'
    ]
  },
  {
    id: 'workshops',
    title: 'Workshops and coaching',
    color: '#F7D811',
    icon: '🎨',
    desc: 'Creative workshops, coaching sessions and learning experiences.',
    pricing: [
      'No charge for ordinary visibility',
      'From 5%–8% of verified booking value',
      'Monthly cap agreed before launch',
      'Ideal for small-group and course sessions'
    ]
  },
  {
    id: 'venue-hire',
    title: 'Venue, pitches or facilities for hire',
    color: '#35621D',
    icon: '🏟️',
    desc: 'Sports pitches, studios, meeting spaces and hireable facilities.',
    pricing: [
      'No charge for ordinary visibility',
      'From 5%–8% of verified booking value',
      'Monthly cap agreed before launch',
      'Great for hire spaces, courts and event venues'
    ]
  },
  {
    id: 'uncategorised',
    title: 'Uncategorised',
    color: '#00EEFF',
    icon: '✨',
    desc: 'Other local experiences and unique pilot-ready offers.',
    pricing: [
      'No charge for ordinary visibility',
      'Tailored pilot pricing',
      'Monthly cap agreed before launch',
      'We\'ll shape the model around your venue'
    ]
  }
];

const faqData = [
  {
    q: 'What does KAYDA charge for?',
    a: 'KAYDA\'s pilot models are based on agreed, measurable outcomes such as verified group check-ins, confirmed bookings or tracked ticket sales. Your exact setup is confirmed before activation.'
  },
  {
    q: 'Do I pay for impressions?',
    a: 'No. Ordinary impressions are shown for context but are not charged during the KAYDA Partner Pilot.'
  },
  {
    q: 'How do check-ins work?',
    a: 'Check-ins are verified through QR codes or partner links after a customer arrives. KAYDA only charges for verified activity.'
  },
  {
    q: 'Can I set a monthly cap?',
    a: 'Yes. Every pilot partner agrees a monthly cap before going live, so there are no unexpected charges.'
  },
  {
    q: 'Can I choose when my offer runs?',
    a: 'Yes. KAYDA supports selected days, times and off-peak windows so your offer fits your trading schedule.'
  },
  {
    q: 'What if a booking is cancelled?',
    a: 'Cancelled or incomplete bookings are not counted as approved billable outcomes. Only confirmed, verified activity is included.'
  },
  {
    q: 'Can I pause my offer?',
    a: 'Yes. You can pause and resume your offer in the partner dashboard at any time.'
  },
  {
    q: 'How long does review take?',
    a: 'Applications are reviewed individually. In prototype mode, you can preview the approved dashboard after submission.'
  },
  {
    q: 'Do I need a booking system?',
    a: 'You do not need a specific booking system. KAYDA can work with your existing website, booking link or QR check-in setup.'
  },
  {
    q: 'Is KAYDA available outside London?',
    a: 'This pilot is shaped around London venues and activity providers. KAYDA may expand to other cities after the pilot phase.'
  }
];

export function PartnerPortal() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showApplication, setShowApplication] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleScroll = (elementId: string) => {
    setTimeout(() => {
      const element = document.getElementById(elementId);
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  return (
    <div className="partner-portal">
      <main className="partner-main">
        {/* Hero Section */}
        <section className="hero kp-section" id="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">KAYDA Partner Pilot</p>
              <h1>Turn local plans into real customers.</h1>
              <p className="lead">
                KAYDA puts your venue in front of groups while they are deciding where to go. You only pay for agreed results — such
                as a confirmed booking or a verified group visit.
              </p>
              <p className="trust-line">
                No charge for ordinary visibility. Clear billing rules. A monthly cap agreed before you go live.
              </p>
              <div className="hero-ctas">
                <button className="btn btn-primary" onClick={() => setShowApplication(true)}>
                  Apply for the KAYDA Partner Pilot
                </button>
                <button className="btn btn-outline" onClick={() => handleScroll('how')}>
                  How KAYDA works
                </button>
              </div>
              <div className="hero-notes">
                <div>
                  <strong>Selected partners only</strong>
                </div>
                <div>Tailored setup with launch support, review and approval.</div>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-shapes">
                <div className="shape k-shape"></div>
                <div className="shape accent"></div>
                <div className="shape text-box">
                  <span>Discover</span>
                  <span>Plan</span>
                  <span>Check in</span>
                  <span>Measure</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="kp-section kp-card-panel" id="how">
          <h2>How KAYDA works for partners</h2>
          <p className="muted">Every partner pilot is reviewed and shaped around your venue, offer and trading hours.</p>
          <div className="steps-grid" role="list">
            <article className="step" role="listitem">
              <div className="step-num">1</div>
              <h3>Get seen at the right moment</h3>
              <p>KAYDA recommends your venue when local groups are choosing what to do.</p>
            </article>
            <article className="step" role="listitem">
              <div className="step-num">2</div>
              <h3>Set a simple group perk</h3>
              <p>Offer something compelling like a welcome drink, free hire or first-booking incentive.</p>
            </article>
            <article className="step" role="listitem">
              <div className="step-num">3</div>
              <h3>Track plans, bookings and visits</h3>
              <p>See how people move from discovery to plan, booking and verified arrival.</p>
            </article>
            <article className="step" role="listitem">
              <div className="step-num">4</div>
              <h3>Pay only for results</h3>
              <p>You only pay for the pilot outcomes agreed before launch. General visibility is free.</p>
            </article>
          </div>
        </section>

        {/* Business Type Selector */}
        <section className="kp-section" id="business-type">
          <div className="section-head">
            <div>
              <h2>What does your business help people do?</h2>
              <p className="muted">
                Choose your category to see a typical KAYDA pilot setup, suggested customer perks and indicative pricing.
              </p>
            </div>
            <button className="btn btn-ghost" onClick={() => handleScroll('pilot-pricing')}>
              View pilot pricing
            </button>
          </div>
          <div className="biz-grid" role="list" aria-label="Business type selector">
            {businessTypes.map((type) => (
              <button
                key={type.id}
                className={`biz-card ${selectedType === type.id ? 'selected' : ''}`}
                onClick={() => setSelectedType(type.id)}
                role="listitem"
              >
                <div className="biz-icon" style={{ backgroundColor: type.color + '40' }}>
                  {type.icon}
                </div>
                <div>
                  <strong>{type.title}</strong>
                  <p className="biz-tag">{type.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="kp-section" id="pilot-pricing">
          <h2>Typical KAYDA Pilot Setup</h2>
          <p className="muted">
            Every pilot is shaped around your venue, customer offer and quieter trading periods. We'll confirm the final setup after
            reviewing your application.
          </p>
          {selectedType ? (
            <div className="pricing-grid">
              {businessTypes
                .filter((t) => t.id === selectedType)
                .map((type) => (
                  <div key={type.id} className="pricing-card selected">
                    <div className="pricing-tag"></div>
                    <h3>{type.title}</h3>
                    <ul>
                      {type.pricing.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                    <button className="btn btn-primary" onClick={() => setShowApplication(true)}>
                      Apply now
                    </button>
                  </div>
                ))}
            </div>
          ) : (
            <div className="pricing-placeholder card">
              <strong>Pick a category above to preview the most relevant KAYDA pilot setup.</strong>
              <p>Once you choose a category, we'll show the matching pricing example and let you apply immediately for the pilot.</p>
            </div>
          )}
        </section>

        {/* FAQ */}
        <section className="kp-section" id="faq">
          <h2>Frequently asked questions</h2>
          <div className="faq-grid">
            {faqData.map((item, idx) => (
              <div key={idx} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                >
                  {item.q}
                </button>
                {expandedFaq === idx && <div className="faq-answer">{item.a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Application Modal */}
        {showApplication && (
          <div className="modal-overlay">
            <div className="modal-content">
              <button className="modal-close" onClick={() => setShowApplication(false)}>×</button>
              <h2>Tell us about your business</h2>
              <p className="muted">This pilot application helps KAYDA review fit, location and offer potential.</p>
              <form className="application-form">
                <div className="form-grid">
                  <div className="form-card">
                    <h3>Business details</h3>
                    <label>
                      Business name
                      <input type="text" required />
                    </label>
                    <label>
                      Trading name (optional)
                      <input type="text" />
                    </label>
                    <label>
                      Business type
                      <select required>
                        <option value="">Select a type</option>
                        {businessTypes.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Main location / postcode
                      <input type="text" required />
                    </label>
                    <label>
                      Website (optional)
                      <input type="url" />
                    </label>
                  </div>
                  <div className="form-card">
                    <h3>Contact details</h3>
                    <label>
                      Contact name
                      <input type="text" required />
                    </label>
                    <label>
                      Email
                      <input type="email" required />
                    </label>
                    <label>
                      Phone
                      <input type="tel" />
                    </label>
                    <label>
                      Message
                      <textarea placeholder="Tell us about your business and what you're looking for..."></textarea>
                    </label>
                  </div>
                </div>
                <div className="form-actions">
                  <button type="button" className="btn btn-primary" onClick={() => alert('Application submitted! We\'ll review and get back to you soon.')}>
                    Submit application
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={() => setShowApplication(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
