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

## 3. Deploy

Push to `main` or run the workflow manually.

## 4. Suggested URL mapping

- `https://keen-mobile-app.com/` marketing homepage
- `https://keen-mobile-app.com/support` App Store support URL
- `https://keen-mobile-app.com/privacy` privacy policy
- `https://keen-mobile-app.com/terms` terms of use
