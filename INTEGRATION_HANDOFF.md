# Production integration handoff

This branch contains a working frontend, but several paths deliberately fall back
to local or preview behaviour. Complete the checklist below before treating the
site as connected to the live Kayda app and backend.

## 1. Configure production environment variables

Set these as GitHub repository variables (or equivalent variables in the chosen
hosting platform) before running `npm run build`:

```text
VITE_API_BASE_URL=https://<public-keen-api-host>
VITE_CLERK_PUBLISHABLE_KEY_PROD=pk_live_<production-key>
VITE_APP_STORE_URL=https://apps.apple.com/<real-keen-listing>
```

The current GitHub Actions workflow already passes the first two variables into
the Vite build. Add `VITE_APP_STORE_URL` to the build step as well if that
workflow is used.

Use the same production Clerk instance as the mobile app/backend if website and
app identities are intended to represent the same user. Configure the production
site URL and all sign-in/sign-up redirect URLs in Clerk.

Never commit `.env` files, Clerk secret keys, payment secrets, AWS credentials,
or backend credentials. A Vite variable is public in the compiled browser bundle,
so only publishable/client-safe values may use the `VITE_` prefix.

## 2. Replace the local authentication fallback

Relevant files:

- `src/lib/auth.ts`
- `src/lib/clerk.tsx`
- `src/main.tsx`

When no Clerk publishable key exists, `src/lib/clerk.tsx` supplies no-op
components and unauthenticated hooks so local UI work can continue. A real
production build must always receive `VITE_CLERK_PUBLISHABLE_KEY_PROD`; no shim
will then be used.

For production:

1. Make the deployment fail if the production Clerk key is absent instead of
   silently shipping the no-op mode.
2. Configure the backend to validate Clerk bearer tokens using the production
   issuer/JWKS and intended audience.
3. Keep admin authorization on the server. The frontend checks
   `user.publicMetadata.role === "admin"` only to control the UI; every admin API
   route must independently validate the token and role.
4. Assign the `admin` role only through a trusted backend or the Clerk dashboard.
   Never allow browser code to write its own authorization metadata.

## 3. Connect feedback to the public backend

Relevant files:

- `src/pages/FeedbackPage.tsx`
- `src/pages/AdminFeedbackPage.tsx`

Both pages fall back to `http://127.0.0.1:4000`. Setting
`VITE_API_BASE_URL` to the HTTPS production API removes that local fallback.
The backend is expected to expose:

```text
GET  /api/feedback/link-context?token=<app-feedback-token>
POST /api/feedback/structured
POST /api/feedback/open
POST /api/feedback/bug-report
GET  /api/feedback/admin/dashboard?range=7|30|90|all
GET  /api/feedback/admin/export.csv?range=7|30|90|all
```

The structured route receives JSON. Open feedback and bug reports use
`multipart/form-data` and may include a `screenshot`. Signed-in requests include
`Authorization: Bearer <Clerk session token>`. The intended identity priority is:

1. a valid signed-in Clerk user;
2. otherwise a valid app feedback token;
3. otherwise an anonymous submission.

Required backend work:

- Allow CORS only from the real website origin(s), including `Authorization` and
  the required content types/methods.
- Validate, expire, and preferably single-purpose-sign app feedback tokens.
- Apply body/file size limits, MIME validation, safe object-storage naming,
  malware controls where appropriate, rate limiting, and abuse protection.
- Return screenshot URLs that are safe to expose (signed URLs if the files are
  private).
- Enforce admin authorization on dashboard/export routes and prevent CSV formula
  injection in exported user text.

Before launch, remove the `?api=` query-string override from
`FeedbackPage.tsx`, or restrict it to an explicit development-only allowlist.
Currently a crafted URL could redirect API calls—and a signed-in user's bearer
token—to an arbitrary host.

## 4. Connect Premium billing

Relevant files:

- `src/pages/PremiumPage.tsx`
- `src/lib/premium.ts`

The Premium buttons currently show a notice instead of calling a billing system.
Implement authenticated backend endpoints that:

- create a checkout session for the selected `monthly` or `annual` plan;
- create a customer-portal session for an existing member;
- process signed payment-provider/app-store webhooks idempotently;
- update the authoritative membership record after verified webhook events.

The UI currently reads these Clerk public metadata fields:

```text
premiumStatus: free | active | pending | payment_failed | cancelled_active | expired
premiumPlan: monthly | annual
premiumRenewalDate: ISO date string
```

Either have a trusted backend mirror verified subscription state into those
fields, or replace this with an authenticated `/me/subscription` API. Do not let
the browser activate Premium or award benefits. Confirm product IDs, prices,
currency, cancellation/refund behaviour, and whether web checkout is permitted
alongside the mobile store billing model before enabling the buttons.

## 5. Connect points and referrals

Relevant files:

- `src/pages/PointsPage.tsx`
- `src/lib/points.ts`

The points page is currently policy copy only, and “Invite a friend” shows a
placeholder notice. Connect it to an authenticated app universal link or a
backend-created referral link/code.

Keep the points ledger authoritative on the backend. Award points only after a
verified eligible event (for example an attended, non-refunded booking), make
awards idempotent, and reverse them on refund/fraud events. Referral rewards must
be protected against self-referral and repeated-account abuse. Treat the values
in `src/lib/points.ts` as display values unless they are supplied by a shared
versioned policy/API.

## 6. Connect the app download and partner application

Relevant files:

- `src/pages/JoinPage.tsx`
- `src/pages/PartnerPortal.tsx`

Replace the placeholder App Store URL by setting `VITE_APP_STORE_URL`. The QR
image currently comes from the third-party `api.qrserver.com` service; generate
and host a static QR asset yourself if the download URL and visitor privacy
requirements call for it. Configure the app's universal/app links so web flows
can return users to the installed app where appropriate.

The partner application form currently ends in a browser `alert` and does not
submit anything. Add a backend endpoint or approved CRM/form integration, send
validated form data, show real pending/success/error states, add spam protection
and rate limiting, and publish the required privacy/consent text. The admin
dashboard preview is sample data; do not represent it as live partner or feedback
data.

## 7. Deploy and verify

The supplied `.github/workflows/deploy.yml` deploys only from `main`, not
`foreman`. A fork owner must configure the AWS/GitHub secrets documented in
`deployment_instructions.md`, merge the reviewed branch to `main` (or
deliberately change the workflow trigger), and configure CloudFront SPA fallback
so client-side routes resolve to `index.html`.

Minimum production smoke test:

1. Build with production variables and confirm no request targets localhost.
2. Sign up, sign in, sign out, and open `/account` with the production Clerk
   instance.
3. Submit anonymous, app-token-linked, and signed-in feedback.
4. Confirm a signed-in user takes priority over an app feedback token.
5. Confirm standard users receive `403` from admin APIs and admins can view and
   export reports.
6. Test upload rejection rules and stored screenshot access.
7. Complete checkout, renewal, cancellation, failed payment, and portal flows in
   the payment provider's test environment.
8. Test points award/reversal and referral anti-abuse cases.
9. Submit a partner application and verify its real destination.
10. Test every direct route through the production CDN, then run accessibility,
    security-header, privacy/cookie, and legal-content reviews.
