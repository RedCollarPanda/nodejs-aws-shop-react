#!/usr/bin/env node
import "source-map-support/register";
import * as cdk from "aws-cdk-lib";
import { ReactShopStack } from "../lib/react-shop-stack";

const app = new cdk.App();

new ReactShopStack(app, "ReactShopStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION ?? "eu-north-1",
  },
  description:
    "Static website hosting for React shop: private S3 bucket + CloudFront with OAC",
});

