# React-shop-cloudfront

Frontend starter project for the **nodejs-aws** mentoring program, deployed to AWS as a static SPA via **S3 + CloudFront** using **AWS CDK**.

## Live demo

CloudFront URL: **https://d64m88nn2bn6i.cloudfront.net**

## Tech stack

- [Vite](https://vitejs.dev/) as a project bundler
- [React](https://beta.reactjs.org/) as a frontend framework
- [React-router-dom](https://reactrouterdotcom.fly.dev/) as a routing library
- [MUI](https://mui.com/) as a UI framework
- [React-query](https://react-query-v3.tanstack.com/) as a data fetching library
- [Formik](https://formik.org/) as a form library
- [Yup](https://github.com/jquense/yup) as a validation schema
- [Vitest](https://vitest.dev/) as a test runner
- [MSW](https://mswjs.io/) as an API mocking library
- [Eslint](https://eslint.org/) as a code linting tool
- [Prettier](https://prettier.io/) as a code formatting tool
- [TypeScript](https://www.typescriptlang.org/) as a type checking tool

## Available Scripts

### `start`

Starts the project in dev mode with mocked API on local environment.

### `build`

Builds the project for production in `dist` folder.

### `preview`

Starts the project in production mode on local environment.

### `test`, `test:ui`, `test:coverage`

Runs tests in console, in browser or with coverage.

### `lint`, `prettier`

Runs linting and formatting for all files in `src` folder.

## AWS deployment (CDK)

The infrastructure lives in [`./cdk`](./cdk):

- Private S3 bucket (Block Public Access = ON, SSE-S3, SSL enforced).
- CloudFront distribution with **Origin Access Control (OAC)** so that the bucket is only accessible via the distribution.
- Default root object `index.html`, custom error responses `403/404 → /index.html` for SPA routing.
- `BucketDeployment` uploads the built `dist/` folder and invalidates the CloudFront cache (`/*`) on every deploy.

### Prerequisites

- Node.js 18+
- AWS CLI v2 configured (`aws configure`) with credentials that can manage S3, CloudFront, CloudFormation, IAM.
- AWS CDK v2 CLI: `npm i -g aws-cdk`
- One-time bootstrap for the target region: `cdk bootstrap aws://<ACCOUNT_ID>/<REGION>`

### Deploy

```sh
# 1) Build the SPA
npm install
npm run build

# 2) Deploy infrastructure + upload assets
cd cdk
npm install
npm run deploy
```

Stack outputs include `SiteUrl`, `BucketName`, `DistributionId`, `DistributionDomainName`.

### Tear down

```sh
cd cdk
npm run destroy
```

## Screenshots

### Task 2.1 – Manual deployment

S3 bucket configured for static website hosting:

![S3 static website hosting settings](docs/task2/bucket_web_hosting_settings.png)

Files uploaded to the bucket:

![Manual bucket upload](docs/task2/manual_backet_deploy.jpg)

CloudFront distribution overview:

![CloudFront distribution](docs/task2/cloudfront_distribution.png)

CloudFront deployment status:

![CloudFront deploy](docs/task2/cloudfront_deploy.jpg)

After Block Public Access enabled (S3 closed to the public, CloudFront only access via OAC):

![Bucket Block Public Access](docs/task2/bucket_block_public_access.png)

Site updated and CloudFront cache invalidated:

![CloudFront after content change](docs/task2/cloudfront_after_shop_change.png)

### Task 2.2 – CDK deployment

Successful `cdk deploy` with stack outputs:

![CDK deploy outputs](docs/task2/cdk_deploy.png)

Direct S3 URL returns 403 (private bucket, OAC-only access):

![Direct S3 access denied](docs/task2/cdk_direct_bucket_403_xml.png)

