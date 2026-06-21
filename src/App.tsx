import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { AdminFeedbackPage } from './pages/AdminFeedbackPage';
import { DataDeletionPage } from './pages/DataDeletionPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { SupportPage } from './pages/SupportPage';
import { TermsPage } from './pages/TermsPage';
import { AccountPage } from './pages/AccountPage';

export function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/feedback" element={<AdminFeedbackPage />} />
        <Route path="/account/*" element={<AccountPage />} />
        <Route path="/data-deletion" element={<DataDeletionPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
    </SiteLayout>
  );
}
