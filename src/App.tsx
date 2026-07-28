import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { AdminFeedbackPage } from './pages/AdminFeedbackPage';
import { CareersPage } from './pages/CareersPage';
import { DataDeletionPage } from './pages/DataDeletionPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HomePage } from './pages/HomePage';
import { JoinPage } from './pages/JoinPage';
import { PartnerPortal } from './pages/PartnerPortal';
import { PrivacyPage } from './pages/PrivacyPage';
import { SupportPage } from './pages/SupportPage';
import { TermsPage } from './pages/TermsPage';
import { AccountPage } from './pages/AccountPage';
import { PremiumPage } from './pages/PremiumPage';
import { PointsPage } from './pages/PointsPage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<SiteLayout><HomePage /></SiteLayout>} />
      <Route path="/join" element={<SiteLayout><JoinPage /></SiteLayout>} />
      <Route path="/partner" element={<SiteLayout><PartnerPortal /></SiteLayout>} />
      <Route path="/admin/feedback" element={<SiteLayout><AdminFeedbackPage /></SiteLayout>} />
      <Route path="/careers" element={<SiteLayout><CareersPage /></SiteLayout>} />
      <Route path="/account/*" element={<SiteLayout><AccountPage /></SiteLayout>} />
      <Route path="/premium" element={<SiteLayout><PremiumPage /></SiteLayout>} />
      <Route path="/points" element={<SiteLayout><PointsPage /></SiteLayout>} />
      <Route path="/data-deletion" element={<SiteLayout><DataDeletionPage /></SiteLayout>} />
      <Route path="/support" element={<SiteLayout><SupportPage /></SiteLayout>} />
      <Route path="/feedback" element={<SiteLayout><FeedbackPage /></SiteLayout>} />
      <Route path="/privacy" element={<SiteLayout><PrivacyPage /></SiteLayout>} />
      <Route path="/terms" element={<SiteLayout><TermsPage /></SiteLayout>} />
    </Routes>
  );
}
