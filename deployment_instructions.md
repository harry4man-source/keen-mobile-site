# Deployment Instructions

## 1. Create infrastructure

You need:

- an S3 bucket for static hosting content
- a CloudFront distribution pointing at that bucket
- Route 53 DNS for `keen-mobile-app.com`
- an ACM certificate in `us-east-1`
- an IAM role for GitHub Actions using OIDC

## 2. GitHub secrets

Set these repository secrets:

- `AWS_ROLE_ARN`
- `AWS_REGION`
- `S3_BUCKET`
- `CLOUDFRONT_DISTRIBUTION_ID`

If your workflow still uses direct AWS keys instead of OIDC, also set:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

## 3. GitHub variables

Set these repository variables:

- `VITE_API_BASE_URL`
- `VITE_CLERK_PUBLISHABLE_KEY_PROD`

`VITE_API_BASE_URL` should point at the Kayda backend base URL that serves feedback endpoints.

`VITE_CLERK_PUBLISHABLE_KEY_PROD` should come from the production Clerk instance for the website.

For local development, set this in your local `.env` file:

- `VITE_CLERK_PUBLISHABLE_KEY_DEV`

The site will automatically use:

- `VITE_CLERK_PUBLISHABLE_KEY_DEV` while running locally
- `VITE_CLERK_PUBLISHABLE_KEY_PROD` during production builds

If needed, `VITE_CLERK_PUBLISHABLE_KEY` still works as a single-key fallback for all environments.

## 4. Deploy

Push to `main` or run the workflow manually.

## 5. Suggested URL mapping

- `https://keen-mobile-app.com/` marketing homepage
- `https://keen-mobile-app.com/support` App Store support URL
- `https://keen-mobile-app.com/feedback` feedback page
- `https://keen-mobile-app.com/account` signed-in account management page
- `https://keen-mobile-app.com/privacy` privacy policy
- `https://keen-mobile-app.com/terms` terms of use
