import { useEffect, useMemo, useState } from 'react';
import { SignInButton, SignedIn, SignedOut, useAuth, useUser } from '../lib/clerk';
import { formatRoleLabel, getUserRole, hasClerkAuth } from '../lib/auth';
import { AdminFeedbackDashboard, AdminFeedbackDashboardPreview } from './AdminFeedbackPage';

const DEFAULT_API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() ||
  (import.meta.env.VITE_FEEDBACK_API_BASE_URL as string | undefined)?.trim() ||
  'http://127.0.0.1:4000';
const GENERAL_FEATURE = 'General / open feedback';

type FeedbackMode = 'structured' | 'open' | 'bug';
type Sentiment = 'positive' | 'neutral' | 'negative';
type ImpactLevel = 'low' | 'medium' | 'high';

type StructuredQuestion = {
  id: string;
  text: string;
  options: string[];
  issueType: string;
  source?: string;
  positiveAnswers?: string[];
  negativeAnswers?: string[];
  mediumAnswers?: string[];
  highImpactAnswers?: string[];
};

type FeatureQuestions = {
  feature: string;
  questions: StructuredQuestion[];
};

type LinkedFeedbackUser = {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  profilePic: string | null;
};

function question(
  id: string,
  text: string,
  options: string[],
  issueType: string,
  source: string,
  positiveAnswers: string[] = [],
  negativeAnswers: string[] = [],
  mediumAnswers: string[] = [],
  highImpactAnswers: string[] = [],
): StructuredQuestion {
  return { id, text, options, issueType, source, positiveAnswers, negativeAnswers, mediumAnswers, highImpactAnswers };
}

const FEATURE_QUESTIONS: FeatureQuestions[] = [
  {
    feature: 'Sign up',
    questions: [
      question('signup-easy', 'Was sign up easy to complete?', ['Yes', 'Somewhat', 'No'], 'onboarding/sign up', 'usability', ['Yes'], ['No'], ['Somewhat']),
      question('signup-personal', 'Did any part of sign up feel too personal or unnecessary?', ['No', 'A little', 'Yes'], 'privacy/location sharing', 'privacy', ['No'], [], ['A little'], ['Yes']),
      question('signup-bugs', 'Did you experience any bugs or errors during sign up?', ['No', 'Yes'], 'bugs/crashes/errors', 'bug', ['No'], [], [], ['Yes']),
    ],
  },
  {
    feature: 'Walkthrough / onboarding',
    questions: [
      question('onboarding-understand', 'After the walkthrough, did you understand what KAYDA is for?', ['Yes', 'Somewhat', 'No'], 'onboarding/sign up', 'value', ['Yes'], ['No'], ['Somewhat']),
      question('onboarding-unclear', 'Did the walkthrough leave any feature unclear?', ['No', 'A little', 'Yes'], 'onboarding/sign up', 'friction', ['No'], ['Yes'], ['A little']),
    ],
  },
  {
    feature: 'Profile page',
    questions: [
      question('profile-richer', 'Would richer profiles help you decide who to make plans with?', ['Yes', 'Maybe', 'No'], 'friends/social', 'social', ['Yes'], ['No'], ['Maybe']),
      question('profile-useful', 'What would make profiles more useful?', ['More photos', 'Interests', 'Availability', 'Mutual friends', 'Short bio', 'Nothing'], 'friends/social', 'value'),
    ],
  },
  {
    feature: 'Map page',
    questions: [
      question('map-find-something', 'Could you find something you would actually want to do?', ['Yes', 'Maybe', 'No'], 'map/discovery', 'value', ['Yes'], ['No'], ['Maybe']),
      question('map-location-comfort', 'Did anything about location sharing make you uncomfortable?', ['No', 'A little', 'Yes'], 'privacy/location sharing', 'privacy', ['No'], [], ['A little'], ['Yes']),
      question('map-nearby-awareness', 'Did the map help you understand what was happening near you?', ['Yes', 'Somewhat', 'No'], 'map/discovery', 'value', ['Yes'], ['No'], ['Somewhat']),
    ],
  },
  {
    feature: 'Filter / search page',
    questions: [
      question('filters-narrow', 'Did the filters help you narrow down what you were looking for?', ['Yes', 'Somewhat', 'No'], 'filters/search', 'value', ['Yes'], ['No'], ['Somewhat']),
      question('filters-easy', 'Were the search filters easy to use?', ['Yes', 'Somewhat', 'No'], 'filters/search', 'usability', ['Yes'], ['No'], ['Somewhat']),
      question('filters-most-useful', 'Which filter would be most useful to add or improve?', ['Distance', 'Time', 'Activity type', 'Group size', 'Age range', 'Cost', 'Vibe'], 'filters/search', 'value'),
    ],
  },
  {
    feature: 'Activity preferences / What are you KAYDA for',
    questions: [
      question('keen-for-easy', 'Was it easy to choose what you are KAYDA for?', ['Yes', 'Somewhat', 'No'], 'activity preferences', 'usability', ['Yes'], ['No'], ['Somewhat']),
      question('keen-for-relevant', 'Did the activity options feel relevant to what you actually do socially?', ['Yes', 'Somewhat', 'No'], 'activity preferences', 'value', ['Yes'], ['No'], ['Somewhat']),
      question('keen-for-category', 'Which activity category needs improving most?', ['Active', 'Food & drink', 'Creative', 'Entertainment', 'Explore', 'Other', 'None'], 'activity preferences', 'value'),
    ],
  },
  {
    feature: 'Create event page',
    questions: [
      question('create-event-clear', 'Was it clear how to create a plan/event?', ['Yes', 'Somewhat', 'No'], 'event creation/planning', 'usability', ['Yes'], ['No'], ['Somewhat']),
      question('create-event-personal-use', 'Would you personally create a plan using KAYDA?', ['Yes', 'Maybe', 'No'], 'event creation/planning', 'market_fit', ['Yes'], [], ['Maybe'], ['No']),
    ],
  },
  {
    feature: 'Create availability page',
    questions: [
      question('availability-easy', 'Was it easy to show when you are available?', ['Yes', 'Somewhat', 'No'], 'calendar/scheduling', 'usability', ['Yes'], ['No'], ['Somewhat']),
      question('availability-comfort', 'Would you be comfortable sharing your availability with others?', ['Yes', 'Maybe', 'No'], 'privacy/location sharing', 'privacy', ['Yes'], [], ['Maybe'], ['No']),
    ],
  },
  {
    feature: 'Group pages',
    questions: [
      question('groups-join-plan', 'Would group pages make you more likely to join a plan?', ['Yes', 'Maybe', 'No'], 'friends/social', 'social', ['Yes'], ['No'], ['Maybe']),
      question('groups-enough-information', 'Did the group page give you enough information to decide whether to join?', ['Yes', 'Somewhat', 'No'], 'friends/social', 'value', ['Yes'], ['No'], ['Somewhat']),
    ],
  },
  {
    feature: 'Messaging',
    questions: [
      question('messaging-expect', 'Would you expect to message people before joining or creating a plan?', ['Yes', 'Maybe', 'No'], 'messaging/chat', 'social', ['Yes'], ['No'], ['Maybe']),
      question('messaging-most-important', 'What messaging feature would matter most?', ['Group chat', '1-to-1 chat', 'Reactions', 'Safety controls', 'I would not use messaging'], 'messaging/chat', 'social'),
    ],
  },
  {
    feature: 'Notifications',
    questions: [
      question('notifications-useful', 'Which notification would be most useful?', ['New nearby plan', 'Friend available', 'Someone joins my plan', 'Plan reminder', 'Message received', 'None'], 'notifications', 'notification'),
    ],
  },
  {
    feature: 'Overall product / market fit',
    questions: [
      question('market-repeat-use', 'After testing KAYDA, would you be likely to use it again?', ['Yes', 'Maybe', 'No'], 'market fit', 'market_fit', ['Yes'], [], ['Maybe'], ['No']),
      question('market-recommend-friend', 'Would you recommend KAYDA to a friend if it worked well?', ['Yes', 'Maybe', 'No'], 'market fit', 'market_fit', ['Yes'], ['No'], ['Maybe']),
      question('market-extra-feature', 'What extra feature would make you more likely to use KAYDA?', ['Better filters', 'More people nearby', 'Friend invites', 'Stronger safety controls', 'Better event suggestions', 'Rewards or points', 'Other'], 'market fit', 'market_fit'),
    ],
  },
  {
    feature: 'Brand / design',
    questions: [
      question('brand-look-feel', 'How would you rate the overall look and feel of KAYDA?', ['Distinctive and appealing', 'Good but could be sharper', 'Neutral', 'Not quite my style'], 'user interface/design', 'design', ['Distinctive and appealing'], ['Not quite my style'], ['Good but could be sharper', 'Neutral']),
      question('brand-social-comfort', 'Does KAYDA feel like an app you would be comfortable being seen using?', ['Yes', 'Maybe', 'No'], 'user interface/design', 'design', ['Yes'], ['No'], ['Maybe']),
    ],
  },
];

function classifyAnswer(item: StructuredQuestion, answer: string): { sentiment: Sentiment; impact_level: ImpactLevel } {
  if (item.positiveAnswers?.includes(answer)) return { sentiment: 'positive', impact_level: 'low' };
  if (item.highImpactAnswers?.includes(answer)) return { sentiment: 'negative', impact_level: 'high' };
  if (item.negativeAnswers?.includes(answer)) return { sentiment: 'negative', impact_level: 'medium' };
  if (item.mediumAnswers?.includes(answer)) return { sentiment: 'neutral', impact_level: 'medium' };
  return { sentiment: 'neutral', impact_level: 'low' };
}

function questionSource(item: StructuredQuestion): string {
  if (item.source) return item.source;
  if (item.issueType === 'privacy/location sharing') return 'privacy';
  if (item.issueType === 'bugs/crashes/errors') return 'bug';
  if (/blocker|stop|unclear|missing|too long/i.test(`${item.id} ${item.text}`)) return 'blocker';
  return 'usability';
}

function FeedbackPageContent({ getAuthToken }: { getAuthToken: () => Promise<string | null> }) {
  const queryParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const feedbackToken = queryParams?.get('token')?.trim() ?? '';
  const apiBaseOverride = queryParams?.get('api')?.trim() ?? '';
  const [mode, setMode] = useState<FeedbackMode | ''>('');
  const [feature, setFeature] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [comment, setComment] = useState('');
  const [openText, setOpenText] = useState('');
  const [openFeature, setOpenFeature] = useState('');
  const [openScreenshot, setOpenScreenshot] = useState<File | null>(null);
  const [bugTitle, setBugTitle] = useState('');
  const [bugDescription, setBugDescription] = useState('');
  const [bugFeature, setBugFeature] = useState('');
  const [bugSeverity, setBugSeverity] = useState('');
  const [bugReproducibility, setBugReproducibility] = useState('');
  const [bugSteps, setBugSteps] = useState('');
  const [bugScreenshot, setBugScreenshot] = useState<File | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [linkedUser, setLinkedUser] = useState<LinkedFeedbackUser | null>(null);

  const config = useMemo(() => FEATURE_QUESTIONS.find((item) => item.feature === feature) ?? null, [feature]);
  const apiBaseUrl = useMemo(
    () => apiBaseOverride || DEFAULT_API_BASE_URL,
    [apiBaseOverride],
  );

  async function buildAuthHeaders(headers?: HeadersInit): Promise<HeadersInit | undefined> {
    const token = await getAuthToken();
    if (!token) {
      return headers;
    }

    return {
      ...(headers ?? {}),
      Authorization: `Bearer ${token}`,
    };
  }

  async function apiRequest(path: string, options: RequestInit): Promise<unknown> {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      headers: await buildAuthHeaders(options.headers),
    });
    const contentType = response.headers.get('content-type') || '';
    const body = contentType.includes('application/json') ? await response.json() : null;
    if (!response.ok) {
      const detail = Array.isArray((body as { detail?: { msg: string }[] } | null)?.detail)
        ? ((body as { detail: { msg: string }[] }).detail.map((item) => item.msg).join(' '))
        : (body as { detail?: string } | null)?.detail;
      throw new Error(detail || 'We could not submit your feedback.');
    }
    return body;
  }

  useEffect(() => {
    if (!feedbackToken) return;
    let active = true;

    void apiRequest(`/api/feedback/link-context?token=${encodeURIComponent(feedbackToken)}`, {
      method: 'GET',
    })
      .then((response) => {
        if (!active) return;
        const payload = response as { user?: LinkedFeedbackUser };
        setLinkedUser(payload.user ?? null);
      })
      .catch(() => {
        if (!active) return;
        setLinkedUser(null);
      });

    return () => {
      active = false;
    };
  }, [apiBaseUrl, feedbackToken]);

  function clearMessages() {
    setStatus('');
    setError('');
    setConfirmed(false);
  }

  function switchMode(nextMode: FeedbackMode) {
    setMode(nextMode);
    clearMessages();
  }

  function updateAnswer(questionId: string, answer: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  }

  async function submitStructured(event: React.FormEvent) {
    event.preventDefault();
    clearMessages();
    if (!config) {
      setError('Choose a page or feature first.');
      return;
    }
    const answered = config.questions.filter((item) => answers[item.id]);
    if (answered.length === 0) {
      setError('Answer at least one question before sending.');
      return;
    }

    setSubmitting(true);
    setStatus('Sending your feedback...');
    try {
      const trimmedComment = comment.trim();
      const feedbacks = answered.map((item) => {
        const answer = answers[item.id];
        const combinedText = `Feature: ${config.feature}. Question: ${item.text}. Answer: ${answer}.${trimmedComment ? ` Comment: ${trimmedComment}.` : ''}`;
        return {
          feedback_type: 'structured',
          feature_area: config.feature,
          question_id: item.id,
          question_text: item.text,
          question_source: questionSource(item),
          answer,
          issue_type: item.issueType,
          optional_comment: trimmedComment || null,
          combined_text: combinedText,
          text: combinedText,
          ...classifyAnswer(item, answer),
        };
      });
      await apiRequest('/api/feedback/structured', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedbackToken, feedbacks }),
      });
      setAnswers({});
      setComment('');
      setConfirmed(true);
      setStatus('');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'We could not submit your feedback. Please try again.');
      setStatus('');
    } finally {
      setSubmitting(false);
    }
  }

  async function submitOpen(event: React.FormEvent) {
    event.preventDefault();
    clearMessages();
    setSubmitting(true);
    setStatus('Sending your feedback...');
    try {
      const formData = new FormData();
      formData.set('text', openText);
      formData.set('feature_area', openFeature || GENERAL_FEATURE);
      if (feedbackToken) formData.set('feedbackToken', feedbackToken);
      if (openScreenshot) formData.set('screenshot', openScreenshot);
      await apiRequest('/api/feedback/open', { method: 'POST', body: formData });
      setOpenText('');
      setOpenFeature('');
      setOpenScreenshot(null);
      setConfirmed(true);
      setStatus('');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'We could not submit your feedback. Please try again.');
      setStatus('');
    } finally {
      setSubmitting(false);
    }
  }

  async function submitBug(event: React.FormEvent) {
    event.preventDefault();
    clearMessages();
    setSubmitting(true);
    setStatus('Sending your feedback...');
    try {
      const formData = new FormData();
      formData.set('title', bugTitle);
      formData.set('description', bugDescription);
      formData.set('feature', bugFeature);
      formData.set('severity', bugSeverity);
      formData.set('reproducibility', bugReproducibility);
      if (feedbackToken) formData.set('feedbackToken', feedbackToken);
      if (bugSteps.trim()) formData.set('reproduction_steps', bugSteps);
      if (bugScreenshot) formData.set('screenshot', bugScreenshot);
      await apiRequest('/api/feedback/bug-report', { method: 'POST', body: formData });
      setBugTitle('');
      setBugDescription('');
      setBugFeature('');
      setBugSeverity('');
      setBugReproducibility('');
      setBugSteps('');
      setBugScreenshot(null);
      setConfirmed(true);
      setStatus('');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'We could not submit your feedback. Please try again.');
      setStatus('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-stack">
      <section className="hero-card feedback-hero">
        <div className="hero-copy">
          <p className="eyebrow">Help shape Kayda</p>
          <h2>Send feedback from one dedicated page.</h2>
          <p className="lead">Choose structured questions, open feedback, or a bug report. Submissions are linked to the signed-in website user when available, otherwise any app feedback token is used as the fallback link.</p>
          {linkedUser ? (
            <p className="lead" style={{ marginTop: 12 }}>
              Sending feedback as{' '}
              <strong>
                {[linkedUser.firstName, linkedUser.lastName].filter(Boolean).join(' ') || linkedUser.email || 'your Kayda account'}
              </strong>
              .
            </p>
          ) : null}
        </div>
        <div className="hero-panel">
          <div className="showcase-card showcase-card-primary">
            <span>Connected feedback</span>
            <strong>Kayda website to Kayda app backend</strong>
            <p>Feedback from this page is sent directly into Kayda so the product team can review issues, suggestions, and screenshots in one place.</p>
          </div>
          <div className="showcase-grid">
            <div className="mini-card accent-active"><span>Mode</span><strong>Structured</strong></div>
            <div className="mini-card accent-eat"><span>Mode</span><strong>Open feedback</strong></div>
            <div className="mini-card accent-creative"><span>Mode</span><strong>Bug reports</strong></div>
            <div className="mini-card accent-explore"><span>Uploads</span><strong>Optional screenshots</strong></div>
          </div>
        </div>
      </section>

      <section className="content-card feedback-page-card">
        {!mode && (
          <>
            <div className="form-heading" style={{ marginBottom: '32px', textAlign: 'center' }}>
              <p className="eyebrow">Feedback</p>
              <h2>Help improve KAYDA</h2>
              <p className="lead" style={{ maxWidth: '500px', margin: '12px auto 0' }}>
                Your feedback helps us improve KAYDA before wider release.
              </p>
            </div>
            <div className="quick-actions-grid">
              <button className="quick-action-card" type="button" onClick={() => switchMode('open')} style={{ cursor: 'pointer', textAlign: 'left' }}>
                <div className="quick-action-icon">💬</div>
                <h3>General feedback</h3>
                <p>Tell us what is working, what is not, or what would make KAYDA better.</p>
              </button>
              <button className="quick-action-card" type="button" onClick={() => switchMode('structured')} style={{ cursor: 'pointer', textAlign: 'left' }}>
                <div className="quick-action-icon">🎯</div>
                <h3>Feature feedback</h3>
                <p>Share thoughts on a specific page or feature in KAYDA.</p>
              </button>
              <button className="quick-action-card" type="button" onClick={() => switchMode('bug')} style={{ cursor: 'pointer', textAlign: 'left' }}>
                <div className="quick-action-icon">🐛</div>
                <h3>Report a bug</h3>
                <p>Let us know when something is not working as expected.</p>
              </button>
            </div>
          </>
        )}

        {mode && (
          <>
            <button
              type="button"
              onClick={() => {
                setMode('');
                clearMessages();
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                cursor: 'pointer',
                marginBottom: '16px',
                fontSize: '14px',
                fontWeight: '700',
              }}
            >
              ← Back
            </button>
          </>
        )}

        {mode === 'structured' ? (
          <form className="feedback-form" onSubmit={submitStructured}>
            <div className="form-heading">
              <p className="eyebrow">Specific questions</p>
              <h2>Which part of Kayda did you use?</h2>
            </div>
            <label htmlFor="feature-select">Page or feature</label>
            <select id="feature-select" value={feature} onChange={(event) => { setFeature(event.target.value); setAnswers({}); }} required>
              <option value="">Choose a page or feature</option>
              {FEATURE_QUESTIONS.map((item) => (
                <option key={item.feature} value={item.feature}>{item.feature}</option>
              ))}
            </select>
            <div className="question-list" aria-live="polite">
              {!config ? (
                <p className="empty-state">Choose a page or feature to see its questions.</p>
              ) : (
                config.questions.map((item) => (
                  <fieldset className="question-card" key={item.id}>
                    <legend>{item.text}</legend>
                    <div className="answer-options">
                      {item.options.map((option) => {
                        const selected = answers[item.id] === option;
                        return (
                          <button key={option} type="button" className={`answer-option ${selected ? 'selected' : ''}`} aria-pressed={selected} onClick={() => updateAnswer(item.id, option)}>
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))
              )}
            </div>
            {config ? (
              <>
                <label htmlFor="structured-comment">Optional comment</label>
                <textarea id="structured-comment" rows={4} placeholder="Add context that applies to your answers" value={comment} onChange={(event) => setComment(event.target.value)} />
              </>
            ) : null}
            <button className="button button-primary feedback-submit" type="submit" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send answers'}
            </button>
          </form>
        ) : null}

        {mode === 'open' ? (
          <form className="feedback-form" onSubmit={submitOpen}>
            <div className="form-heading">
              <p className="eyebrow">Open feedback</p>
              <h2>What would you like us to know?</h2>
            </div>
            <label htmlFor="open-text">Your feedback</label>
            <textarea id="open-text" rows={7} required placeholder="Share an idea, concern, or something you enjoyed" value={openText} onChange={(event) => setOpenText(event.target.value)} />
            <label htmlFor="open-feature">Page or feature <span>Optional</span></label>
            <select id="open-feature" value={openFeature} onChange={(event) => setOpenFeature(event.target.value)}>
              <option value="">General feedback</option>
              {FEATURE_QUESTIONS.map((item) => (
                <option key={item.feature} value={item.feature}>{item.feature}</option>
              ))}
            </select>
            <label htmlFor="open-screenshot">Screenshot <span>Optional, up to 8 MB</span></label>
            <input id="open-screenshot" type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp" onChange={(event) => setOpenScreenshot(event.target.files?.[0] ?? null)} />
            <p className="field-help">PNG, JPG, JPEG, or WEBP.</p>
            <button className="button button-primary feedback-submit" type="submit" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send feedback'}
            </button>
          </form>
        ) : null}

        {mode === 'bug' ? (
          <form className="feedback-form" onSubmit={submitBug}>
            <div className="form-heading">
              <p className="eyebrow bug-eyebrow">Report bug</p>
              <h2>Help us understand what happened</h2>
            </div>
            <label htmlFor="bug-title">Bug title or short summary</label>
            <input id="bug-title" type="text" required maxLength={160} placeholder="For example: Map does not load" value={bugTitle} onChange={(event) => setBugTitle(event.target.value)} />
            <label htmlFor="bug-description">What went wrong?</label>
            <textarea id="bug-description" rows={5} required placeholder="Tell us what you expected and what happened instead" value={bugDescription} onChange={(event) => setBugDescription(event.target.value)} />
            <label htmlFor="bug-feature">Which page or feature were you using?</label>
            <select id="bug-feature" required value={bugFeature} onChange={(event) => setBugFeature(event.target.value)}>
              <option value="">Choose a page or feature</option>
              {FEATURE_QUESTIONS.map((item) => (
                <option key={item.feature} value={item.feature}>{item.feature}</option>
              ))}
            </select>
            <label htmlFor="bug-severity">Severity</label>
            <select id="bug-severity" required value={bugSeverity} onChange={(event) => setBugSeverity(event.target.value)}>
              <option value="">Choose severity</option>
              <option value="Minor">Minor</option>
              <option value="Annoying">Annoying</option>
              <option value="Blocking">Blocking</option>
              <option value="Critical">Critical</option>
            </select>
            <label htmlFor="bug-reproducibility">Can you reproduce it?</label>
            <select id="bug-reproducibility" required value={bugReproducibility} onChange={(event) => setBugReproducibility(event.target.value)}>
              <option value="">Choose an answer</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="Not sure">Not sure</option>
            </select>
            <label htmlFor="bug-steps">Steps to reproduce <span>Optional</span></label>
            <textarea id="bug-steps" rows={5} placeholder={"1. Opened the map\n2. Tapped..."} value={bugSteps} onChange={(event) => setBugSteps(event.target.value)} />
            <label htmlFor="bug-screenshot">Screenshot <span>Optional, up to 8 MB</span></label>
            <input id="bug-screenshot" type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp" onChange={(event) => setBugScreenshot(event.target.files?.[0] ?? null)} />
            <p className="field-help">PNG, JPG, JPEG, or WEBP.</p>
            <button className="button button-primary feedback-submit" type="submit" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send bug report'}
            </button>
          </form>
        ) : null}

        {status ? <p className="status-message" role="status">{status}</p> : null}
        {error ? <p className="error-message" role="alert">{error}</p> : null}
        {confirmed ? (
          <div className="confirmation" role="status">
            <strong>Thank you.</strong>
            <span>Your feedback has been sent to the Kayda team.</span>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function FeedbackPageWithAuth() {
  const { getToken } = useAuth();
  return (
    <div className="feedback-with-admin">
      <FeedbackAdminPanel />
      <FeedbackPageContent getAuthToken={getToken} />
    </div>
  );
}

function FeedbackAdminPanel() {
  return (
    <>
      <section className="content-card feedback-admin-login-card">
        <div>
          <p className="section-kicker">Admin</p>
          <h3>Feedback history and analysis</h3>
          <p>
            Admins can sign in here to review all feedback submissions, trend analysis, issue breakdowns, and change
            the reporting time period.
          </p>
        </div>
        <SignedOut>
          <SignInButton mode="modal" forceRedirectUrl="/feedback">
            <button type="button" className="button button-secondary">
              Admin login
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <FeedbackAdminStatus />
        </SignedIn>
      </section>
      <SignedIn>
        <FeedbackAdminDashboardGate />
      </SignedIn>
      <SignedOut>
        <div className="feedback-admin-dashboard-wrap">
          <AdminFeedbackDashboardPreview />
        </div>
      </SignedOut>
    </>
  );
}

function FeedbackAdminStatus() {
  const { isLoaded, user } = useUser();

  if (!isLoaded) {
    return <p className="field-help">Checking admin access...</p>;
  }

  const role = getUserRole(user?.publicMetadata as Record<string, unknown> | undefined);
  if (!user || role.toLowerCase() !== 'admin') {
    return (
      <p className="field-help">
        Signed in as <strong>{formatRoleLabel(role)}</strong>. Admin access is required to view feedback history.
      </p>
    );
  }

  return <p className="field-help">Signed in as admin. Dashboard controls are available below.</p>;
}

function FeedbackAdminDashboardGate() {
  const { isLoaded, user } = useUser();

  if (!isLoaded || !user) {
    return null;
  }

  const role = getUserRole(user.publicMetadata as Record<string, unknown> | undefined);
  if (role.toLowerCase() !== 'admin') {
    return null;
  }

  return (
    <div className="feedback-admin-dashboard-wrap">
      <AdminFeedbackDashboard />
    </div>
  );
}

export function FeedbackPage() {
  if (!hasClerkAuth) {
    return (
      <div className="feedback-with-admin">
        <FeedbackAdminUnavailable />
        <div className="feedback-admin-dashboard-wrap">
          <AdminFeedbackDashboardPreview />
        </div>
        <FeedbackPageContent getAuthToken={async () => null} />
      </div>
    );
  }

  return <FeedbackPageWithAuth />;
}

function FeedbackAdminUnavailable() {
  return (
    <section className="content-card feedback-admin-login-card">
      <div>
        <p className="section-kicker">Admin</p>
        <h3>Feedback history and analysis</h3>
        <p>
          Admin login will appear here once Clerk authentication is configured for the site.
        </p>
      </div>
      <p className="field-help">Missing <code>VITE_CLERK_PUBLISHABLE_KEY</code>.</p>
    </section>
  );
}
