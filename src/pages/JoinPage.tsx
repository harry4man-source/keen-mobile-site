import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, SignUpButton } from '../lib/clerk';
import { hasClerkAuth } from '../lib/auth';

const APP_STORE_URL =
  (import.meta.env.VITE_APP_STORE_URL as string | undefined)?.trim() ||
  'https://apps.apple.com/app/keen-mobile-app';

const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=12&data=${encodeURIComponent(APP_STORE_URL)}`;

export function JoinPage() {
  return (
    <div className="page-stack join-page">
      <section className="join-hero">
        <div className="join-copy">
          <p className="section-kicker">Get Kayda</p>
          <h2>Create your account, then get Kayda.</h2>
          <p>
            Sign up for Kayda on the web, then scan the QR code to open the app download page on your phone.
          </p>
          <div className="join-actions">
            {hasClerkAuth ? (
              <>
                <SignedOut>
                  <SignUpButton mode="modal" forceRedirectUrl="/account">
                    <button type="button" className="button button-primary">
                      Get Kayda
                    </button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <Link className="button button-primary" to="/account">
                    Open account settings
                  </Link>
                </SignedIn>
              </>
            ) : (
              <Link className="button button-primary" to="/account">
                Get Kayda
              </Link>
            )}
            <a className="button button-secondary" href={APP_STORE_URL} target="_blank" rel="noreferrer">
              Get Kayda
            </a>
          </div>
        </div>
        <div className="join-download-card" aria-label="Kayda app download QR code">
          <div className="qr-frame">
            <img src={qrCodeUrl} alt="QR code linking to the Kayda App Store download" />
          </div>
          <div>
            <span>Scan to download</span>
            <strong>Kayda on the App Store</strong>
          </div>
        </div>
      </section>
    </div>
  );
}
