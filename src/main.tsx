import React from 'react';
import ReactDOM from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { clerkPublishableKey, hasClerkAuth } from './lib/auth';
import './styles.css';

const content = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  hasClerkAuth ? (
    <ClerkProvider
      publishableKey={clerkPublishableKey}
      appearance={{
        variables: {
          colorPrimary: '#34c759',
          colorBackground: '#1c1c1e',
          colorInputBackground: 'rgba(255, 255, 255, 0.04)',
          colorInputText: '#ffffff',
          colorText: '#ffffff',
          colorTextSecondary: '#a6a6a6',
          colorNeutral: '#3a3a3c',
          borderRadius: '18px',
          fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        },
        elements: {
          modalBackdrop: 'site-clerk-backdrop',
          modalContent: 'site-clerk-modal',
          cardBox: 'site-clerk-card-box',
          card: 'site-clerk-card',
          headerTitle: 'site-clerk-title',
          headerSubtitle: 'site-clerk-subtitle',
          socialButtonsBlockButton: 'site-clerk-social-button',
          socialButtonsBlockButtonText: 'site-clerk-social-button-text',
          dividerLine: 'site-clerk-divider-line',
          dividerText: 'site-clerk-divider-text',
          formFieldLabel: 'site-clerk-label',
          formFieldInput: 'site-clerk-input',
          formButtonPrimary: 'site-clerk-primary-button',
          footer: 'site-clerk-footer',
          footerActionText: 'site-clerk-footer-text',
          footerActionLink: 'site-clerk-link',
          formFieldHintText: 'site-clerk-hint',
          formFieldErrorText: 'site-clerk-error',
          identityPreviewText: 'site-clerk-identity-text',
          formResendCodeLink: 'site-clerk-link',
          otpCodeFieldInput: 'site-clerk-input',
          alertText: 'site-clerk-error',
          alertClerkError: 'site-clerk-error',
        },
      }}
    >
      {content}
    </ClerkProvider>
  ) : (
    content
  ),
);
