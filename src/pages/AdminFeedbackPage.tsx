import { RedirectToSignIn, SignedIn, SignedOut, useAuth, useUser } from '../lib/clerk';
import { useEffect, useMemo, useState } from 'react';
import { formatRoleLabel, getUserRole, hasClerkAuth } from '../lib/auth';

const DEFAULT_API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() ||
  (import.meta.env.VITE_FEEDBACK_API_BASE_URL as string | undefined)?.trim() ||
  'http://127.0.0.1:4000';

const RANGE_OPTIONS = [
  { value: '7', label: '7 days' },
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
  { value: 'all', label: 'All time' },
] as const;

type CountRow = {
  name: string;
  count: number;
};

type DailyCount = {
  date: string;
  count: number;
};

type RecentSubmission = {
  id: string;
  submittedAt: string;
  mode: string;
  featureArea: string | null;
  sentiment: string | null;
  impactLevel: string | null;
  issueType: string | null;
  title: string | null;
  text: string;
  answer: string | null;
  screenshotUrl: string | null;
  userLabel: string;
  userEmail: string | null;
};

type DashboardData = {
  rangeDays: number | null;
  totals: {
    total: number;
    linked: number;
    anonymous: number;
    screenshots: number;
    highImpact: number;
    lastSubmittedAt: string | null;
  };
  modeCounts: CountRow[];
  sentimentCounts: CountRow[];
  issueCounts: CountRow[];
  featureCounts: CountRow[];
  questionCounts: CountRow[];
  contributorCounts: CountRow[];
  dailyCounts: DailyCount[];
  recentSubmissions: RecentSubmission[];
};

function formatDateTime(value: string | null) {
  if (!value) return 'No submissions yet';

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}

function formatShortDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(value));
}

export function AdminFeedbackDashboard() {
  const { getToken } = useAuth();
  const { isLoaded, user } = useUser();
  const [range, setRange] = useState<(typeof RANGE_OPTIONS)[number]['value']>('30');
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);

  const role = useMemo(
    () => (user ? getUserRole(user.publicMetadata as Record<string, unknown> | undefined) : 'standard'),
    [user],
  );
  const isAdmin = role.toLowerCase() === 'admin';

  useEffect(() => {
    if (!isLoaded || !user || !isAdmin) {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const token = await getToken();
        if (!token) {
          throw new Error('Missing session token.');
        }

        const response = await fetch(`${DEFAULT_API_BASE_URL}/api/feedback/admin/dashboard?range=${range}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const body = await response.json().catch(() => null);
        if (!response.ok) {
          throw new Error(body?.message || 'We could not load the admin feedback dashboard.');
        }

        if (active) {
          setDashboard(body as DashboardData);
        }
      } catch (caught) {
        if (active) {
          setError(caught instanceof Error ? caught.message : 'We could not load the admin feedback dashboard.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadDashboard();

    return () => {
      active = false;
    };
  }, [getToken, isAdmin, isLoaded, range, user]);

  async function exportReport() {
    setExporting(true);
    setError('');

    try {
      const token = await getToken();
      if (!token) {
        throw new Error('Missing session token.');
      }

      const response = await fetch(`${DEFAULT_API_BASE_URL}/api/feedback/admin/export.csv?range=${range}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.message || 'We could not export the feedback report.');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `keen-feedback-report-${range}.csv`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.URL.revokeObjectURL(url);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'We could not export the feedback report.');
    } finally {
      setExporting(false);
    }
  }

  if (!isLoaded || loading) {
    return (
      <section className="content-card">
        <p className="section-kicker">Admin</p>
        <h2>Loading feedback dashboard</h2>
        <p>Fetching the latest submissions, summaries, and report data.</p>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="content-card">
        <p className="section-kicker">Admin</p>
        <h2>Admin access only</h2>
        <p>
          Your current role is <strong>{formatRoleLabel(role)}</strong>. This dashboard is only available to admin
          accounts.
        </p>
      </section>
    );
  }

  if (!dashboard) {
    return (
      <section className="content-card">
        <p className="section-kicker">Admin</p>
        <h2>Feedback dashboard unavailable</h2>
        <p>{error || 'We could not load feedback data right now.'}</p>
      </section>
    );
  }

  const dailyMax = Math.max(...dashboard.dailyCounts.map((item) => item.count), 1);
  const latestQuestionRows = dashboard.questionCounts.slice(0, 6);

  return (
    <div className="page-stack">
      <section className="hero-card admin-dashboard-hero">
        <div className="hero-copy">
          <p className="section-kicker accent-active">Admin dashboard</p>
          <h2>Review live feedback trends and export a working report.</h2>
          <p className="lead">
            This view pulls together structured answers, open feedback, and bug reports from the Kayda website into
            one review surface.
          </p>
        </div>
        <div className="hero-panel">
          <div className="showcase-card showcase-card-primary">
            <span>Latest submission</span>
            <strong>{formatDateTime(dashboard.totals.lastSubmittedAt)}</strong>
            <p>
              {dashboard.totals.total} submissions in the selected range, with {dashboard.totals.highImpact} marked
              high impact.
            </p>
          </div>
        </div>
      </section>

      <section className="content-card admin-dashboard-toolbar">
        <div>
          <p className="section-kicker">Range</p>
          <h3>Feedback window</h3>
        </div>
        <div className="admin-range-controls" aria-label="Feedback report range">
          {RANGE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`admin-range-button${range === option.value ? ' is-active' : ''}`}
              onClick={() => setRange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button type="button" className="button button-primary" onClick={exportReport} disabled={exporting}>
          {exporting ? 'Exporting…' : 'Export CSV report'}
        </button>
      </section>

      {error ? (
        <section className="content-card">
          <p className="error-message" role="alert">
            {error}
          </p>
        </section>
      ) : null}

      <section className="grid grid-two admin-summary-grid">
        <article className="content-card admin-metric-card">
          <span>Total submissions</span>
          <strong>{dashboard.totals.total}</strong>
          <p>{dashboard.totals.linked} linked to signed-in users.</p>
        </article>
        <article className="content-card admin-metric-card">
          <span>Anonymous</span>
          <strong>{dashboard.totals.anonymous}</strong>
          <p>Submissions sent without a linked feedback token.</p>
        </article>
        <article className="content-card admin-metric-card">
          <span>Screenshots</span>
          <strong>{dashboard.totals.screenshots}</strong>
          <p>Uploads attached to open feedback and bug reports.</p>
        </article>
        <article className="content-card admin-metric-card">
          <span>High impact</span>
          <strong>{dashboard.totals.highImpact}</strong>
          <p>Structured answers marked as high impact.</p>
        </article>
      </section>

      <section className="grid grid-two">
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Visuals</p>
          <h3>Submission pace</h3>
          <div className="admin-daily-bars" aria-label="Daily feedback volume">
            {dashboard.dailyCounts.map((item) => (
              <div key={item.date} className="admin-daily-bar-group">
                <div
                  className="admin-daily-bar"
                  style={{ height: `${Math.max((item.count / dailyMax) * 100, item.count ? 12 : 4)}%` }}
                />
                <strong>{item.count}</strong>
                <span>{formatShortDate(item.date)}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="content-card admin-chart-card">
          <p className="section-kicker">People</p>
          <h3>Top contributors</h3>
          <div className="admin-bar-list">
            {dashboard.contributorCounts.length ? (
              dashboard.contributorCounts.map((row) => (
                <BarRow key={row.name} row={row} max={dashboard.contributorCounts[0].count} />
              ))
            ) : (
              <p>No linked contributors in this range.</p>
            )}
          </div>
        </article>
      </section>

      <section className="grid grid-two">
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Breakdown</p>
          <h3>By submission mode</h3>
          <div className="admin-bar-list">
            {dashboard.modeCounts.map((row) => (
              <BarRow key={row.name} row={row} max={dashboard.modeCounts[0]?.count ?? 1} />
            ))}
          </div>
        </article>
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Signal</p>
          <h3>Sentiment and impact</h3>
          <div className="admin-bar-list">
            {dashboard.sentimentCounts.length ? (
              dashboard.sentimentCounts.map((row) => (
                <BarRow key={row.name} row={row} max={dashboard.sentimentCounts[0].count} />
              ))
            ) : (
              <p>No sentiment-tagged records in this range yet.</p>
            )}
          </div>
          {latestQuestionRows.length ? (
            <div className="admin-inline-notes">
              <span>Most frequent structured prompts:</span>
              {latestQuestionRows.map((row) => (
                <strong key={row.name}>
                  {row.name} ({row.count})
                </strong>
              ))}
            </div>
          ) : null}
        </article>
      </section>

      <section className="grid grid-two">
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Topics</p>
          <h3>Feature areas</h3>
          <div className="admin-bar-list">
            {dashboard.featureCounts.length ? (
              dashboard.featureCounts.map((row) => (
                <BarRow key={row.name} row={row} max={dashboard.featureCounts[0].count} />
              ))
            ) : (
              <p>No feature-area tags captured in this range yet.</p>
            )}
          </div>
        </article>
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Issues</p>
          <h3>Issue types</h3>
          <div className="admin-bar-list">
            {dashboard.issueCounts.length ? (
              dashboard.issueCounts.map((row) => (
                <BarRow key={row.name} row={row} max={dashboard.issueCounts[0].count} />
              ))
            ) : (
              <p>No issue-type data captured in this range yet.</p>
            )}
          </div>
        </article>
      </section>

      <section className="content-card admin-table-card">
        <div className="admin-table-header">
          <div>
            <p className="section-kicker">Recent</p>
            <h3>Latest feedback submissions</h3>
          </div>
          <p>Showing the 25 most recent rows from the selected range.</p>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Submitted</th>
                <th>User</th>
                <th>Mode</th>
                <th>Feature</th>
                <th>Signal</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.recentSubmissions.map((item) => (
                <tr key={item.id}>
                  <td>{formatDateTime(item.submittedAt)}</td>
                  <td>
                    <strong>{item.userLabel}</strong>
                    {item.userEmail ? <span>{item.userEmail}</span> : null}
                  </td>
                  <td>{item.mode}</td>
                  <td>{item.featureArea || 'General'}</td>
                  <td>
                    <span className="admin-signal-pill">{item.sentiment || item.impactLevel || 'Unscored'}</span>
                  </td>
                  <td>
                    <strong>{item.title || item.answer || item.issueType || 'Feedback entry'}</strong>
                    <span>{item.text}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function AdminFeedbackDashboardPreview() {
  const [range, setRange] = useState<(typeof RANGE_OPTIONS)[number]['value']>('30');
  const previewTotals = range === '7'
    ? { total: 42, highImpact: 5, screenshots: 9, linked: 31, anonymous: 11 }
    : range === '90'
      ? { total: 318, highImpact: 29, screenshots: 64, linked: 242, anonymous: 76 }
      : range === 'all'
        ? { total: 642, highImpact: 51, screenshots: 118, linked: 491, anonymous: 151 }
        : { total: 126, highImpact: 14, screenshots: 28, linked: 92, anonymous: 34 };
  const dailyCounts = [
    { date: '2026-07-03', count: 7 },
    { date: '2026-07-04', count: 11 },
    { date: '2026-07-05', count: 8 },
    { date: '2026-07-06', count: 18 },
    { date: '2026-07-07', count: 22 },
    { date: '2026-07-08', count: 16 },
    { date: '2026-07-09', count: 26 },
  ];
  const dailyMax = Math.max(...dailyCounts.map((item) => item.count), 1);
  const modeRows = [
    { name: 'Structured', count: Math.round(previewTotals.total * 0.52) },
    { name: 'Open feedback', count: Math.round(previewTotals.total * 0.31) },
    { name: 'Bug report', count: Math.round(previewTotals.total * 0.17) },
  ];
  const contributorRows = [
    { name: 'Maya L.', count: 12 },
    { name: 'Alex P.', count: 9 },
    { name: 'Sam R.', count: 7 },
  ];

  return (
    <div className="page-stack admin-preview-dashboard">
      <section className="hero-card admin-dashboard-hero">
        <div className="hero-copy">
          <p className="section-kicker accent-active">Admin preview</p>
          <h2>What admins see after a successful login.</h2>
          <p className="lead">
            This sample dashboard mirrors the live feedback view: history, analysis, range controls, and export.
          </p>
        </div>
        <div className="hero-panel">
          <div className="showcase-card showcase-card-primary">
            <span>Latest submission</span>
            <strong>{formatDateTime('2026-07-09T10:42:00.000Z')}</strong>
            <p>{previewTotals.total} submissions in this preview range, with {previewTotals.highImpact} high impact signals.</p>
          </div>
        </div>
      </section>

      <section className="content-card admin-dashboard-toolbar">
        <div>
          <p className="section-kicker">Range</p>
          <h3>Feedback window</h3>
        </div>
        <div className="admin-range-controls" aria-label="Preview feedback report range">
          {RANGE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`admin-range-button${range === option.value ? ' is-active' : ''}`}
              onClick={() => setRange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button type="button" className="button button-primary" disabled>
          Export CSV report
        </button>
      </section>

      <section className="grid grid-two admin-summary-grid">
        <article className="content-card admin-metric-card">
          <span>Total submissions</span>
          <strong>{previewTotals.total}</strong>
          <p>{previewTotals.linked} linked to signed-in users.</p>
        </article>
        <article className="content-card admin-metric-card">
          <span>Anonymous</span>
          <strong>{previewTotals.anonymous}</strong>
          <p>Submissions sent without a linked feedback token.</p>
        </article>
        <article className="content-card admin-metric-card">
          <span>Screenshots</span>
          <strong>{previewTotals.screenshots}</strong>
          <p>Uploads attached to open feedback and bug reports.</p>
        </article>
        <article className="content-card admin-metric-card">
          <span>High impact</span>
          <strong>{previewTotals.highImpact}</strong>
          <p>Structured answers marked as high impact.</p>
        </article>
      </section>

      <section className="grid grid-two">
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Visuals</p>
          <h3>Submission pace</h3>
          <div className="admin-daily-bars" aria-label="Preview daily feedback volume">
            {dailyCounts.map((item) => (
              <div key={item.date} className="admin-daily-bar-group">
                <div className="admin-daily-bar" style={{ height: `${Math.max((item.count / dailyMax) * 100, 12)}%` }} />
                <strong>{item.count}</strong>
                <span>{formatShortDate(item.date)}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Breakdown</p>
          <h3>By submission mode</h3>
          <div className="admin-bar-list">
            {modeRows.map((row) => (
              <BarRow key={row.name} row={row} max={modeRows[0].count} />
            ))}
          </div>
          <div className="admin-inline-notes">
            <span>Most frequent prompts:</span>
            <strong>Map page (18)</strong>
            <strong>Sign up (14)</strong>
            <strong>Brand / design (11)</strong>
          </div>
        </article>
      </section>

      <section className="grid grid-two">
        <article className="content-card admin-chart-card">
          <p className="section-kicker">People</p>
          <h3>Top contributors</h3>
          <div className="admin-bar-list">
            {contributorRows.map((row) => (
              <BarRow key={row.name} row={row} max={contributorRows[0].count} />
            ))}
          </div>
        </article>
        <article className="content-card admin-chart-card">
          <p className="section-kicker">Issues</p>
          <h3>Top themes</h3>
          <div className="admin-bar-list">
            <BarRow row={{ name: 'Map discovery', count: 31 }} max={31} />
            <BarRow row={{ name: 'Notifications', count: 19 }} max={31} />
            <BarRow row={{ name: 'Onboarding clarity', count: 16 }} max={31} />
          </div>
        </article>
      </section>

      <section className="content-card admin-table-card">
        <div className="admin-table-header">
          <div>
            <p className="section-kicker">Recent</p>
            <h3>Latest feedback submissions</h3>
          </div>
          <p>Example rows from the selected range.</p>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Submitted</th>
                <th>User</th>
                <th>Mode</th>
                <th>Feature</th>
                <th>Signal</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{formatDateTime('2026-07-09T10:42:00.000Z')}</td>
                <td><strong>Maya L.</strong><span>maya@example.com</span></td>
                <td>Open</td>
                <td>Map page</td>
                <td><span className="admin-signal-pill">Positive</span></td>
                <td><strong>Nearby plans felt useful</strong><span>The map helped me decide what to do tonight.</span></td>
              </tr>
              <tr>
                <td>{formatDateTime('2026-07-08T18:20:00.000Z')}</td>
                <td><strong>Anonymous tester</strong></td>
                <td>Bug report</td>
                <td>Notifications</td>
                <td><span className="admin-signal-pill">High impact</span></td>
                <td><strong>Plan reminder arrived late</strong><span>Reminder appeared after the scheduled start time.</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function BarRow({ row, max }: { row: CountRow; max: number }) {
  return (
    <div className="admin-bar-row">
      <span className="admin-bar-label" title={row.name}>
        {row.name}
      </span>
      <div className="admin-bar-track" aria-hidden="true">
        <div className="admin-bar-fill" style={{ width: `${(row.count / Math.max(max, 1)) * 100}%` }} />
      </div>
      <strong>{row.count}</strong>
    </div>
  );
}

function AdminUnavailable() {
  return (
    <section className="content-card">
      <p className="section-kicker">Admin</p>
      <h2>Admin tools are unavailable right now</h2>
      <p>This site needs Clerk authentication before the admin feedback dashboard can be used securely.</p>
    </section>
  );
}

export function AdminFeedbackPage() {
  if (!hasClerkAuth) {
    return <AdminUnavailable />;
  }

  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <AdminFeedbackDashboard />
      </SignedIn>
    </>
  );
}
