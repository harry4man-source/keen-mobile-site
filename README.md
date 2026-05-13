# keen-mobile-site

Static React + TypeScript website for the Keen mobile app.

## Pages

- `/` home / marketing
- `/support` support page for App Store Connect
- `/privacy` privacy policy
- `/terms` terms of use

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Deployment target

This site is intended to deploy to Amazon S3 behind CloudFront, with GitHub Actions handling build, sync, and cache invalidation on pushes to `main`.

## AWS deployment model

This project is designed to deploy the built `dist/` folder to an S3 bucket behind CloudFront.

Expected GitHub Actions secrets:

- `AWS_ROLE_ARN`
- `AWS_REGION`
- `S3_BUCKET`
- `CLOUDFRONT_DISTRIBUTION_ID`

The workflow assumes GitHub OIDC with an IAM role trusted by GitHub Actions.
