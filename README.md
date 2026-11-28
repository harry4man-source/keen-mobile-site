# keen-mobile-site

Static React + TypeScript website for the Kayda mobile app.

## Pages

- `/` home / marketing
- `/support` support page for App Store Connect
- `/feedback` feedback capture page backed by the Kayda API
- `/privacy` privacy policy
- `/terms` terms of use
- `/account` signed-in user account management powered by Clerk

## Local development

```bash
npm install
npm run dev
```

Environment variables used by the site:

- `VITE_API_BASE_URL` for feedback submissions
- `VITE_CLERK_PUBLISHABLE_KEY_DEV` for local development auth
- `VITE_CLERK_PUBLISHABLE_KEY_PROD` for production builds

Optional fallback:

- `VITE_CLERK_PUBLISHABLE_KEY` if you want one key used in every environment

## Production build

```bash
npm run build
```

## Collaborator production handoff

Before connecting or deploying the live app, backend, authentication, billing,
points, referrals, and partner flows, follow
[`INTEGRATION_HANDOFF.md`](INTEGRATION_HANDOFF.md).

## Deployment target

This site is intended to deploy to Amazon S3 behind CloudFront, with GitHub Actions handling build, sync, and cache invalidation on pushes to `main`.

## AWS deployment model

This project is designed to deploy the built `dist/` folder to an S3 bucket behind CloudFront.

Expected GitHub Actions secrets:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `S3_BUCKET`
- `CLOUDFRONT_DISTRIBUTION_ID`

Expected GitHub Actions variables:

- `VITE_API_BASE_URL`
- `VITE_CLERK_PUBLISHABLE_KEY_PROD`

The current workflow uses AWS access keys in GitHub Actions to upload the built site to S3 and invalidate the CloudFront distribution after each deploy.
