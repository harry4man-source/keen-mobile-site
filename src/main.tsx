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
  hasClerkAuth ? <ClerkProvider publishableKey={clerkPublishableKey}>{content}</ClerkProvider> : content,
);
