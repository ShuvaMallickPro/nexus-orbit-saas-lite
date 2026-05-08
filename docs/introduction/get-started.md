---
outline: deep
---

# Get Started

NexusOrbit is an all-in-one SaaS boilerplate for building modern applications faster—without sacrificing code quality.

![Hero Section](/hero-section.png)

## Build and launch in a day

This guide walks you through installing dependencies, setting up configuration, and preparing environment variables so you can run the app locally and start shipping.

## Built-in Features

NexusOrbit comes pre-equipped with the essentials you need to launch quickly:

<div class="space-y-4">
  <div class="feature-box">
    <h3>Authentication</h3>
    <p>Google OAuth and Credential-based integration</p>
  </div>

  <div class="feature-box">
    <h3>Payments</h3>
    <p>Stripe-powered subscriptions and checkout experience</p>
  </div>

  <div class="feature-box">
    <h3>Database</h3>
    <p>MongoDB database managed through Prisma ORM</p>
  </div>

  <div class="feature-box">
    <h3>Emails</h3>
    <p>Transactional emails via Resend with customizable React templates</p>
  </div>

  <div class="feature-box">
    <h3>Storage</h3>
    <p>Effortless file and image storage using AWS S3</p>
  </div>
</div>

## Install Dependencies

```bash
npm install
```

## App Config File

Use `src/config.ts` to configure your application. Each key is documented—review it carefully before deploying.

## Environment Variables

1. Rename `.env.example` to `.env`
2. Generate an `AUTH_SECRET` at `https://auth-secret-gen.vercel.app/` and paste it into `.env`

### `.env.example`

```env
AUTH_URL="http://localhost:3000"

# Generate SECRET using this https://auth-secret-gen.vercel.app/
AUTH_SECRET=""

DATABASE_URL=""

AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

AUTH_RESEND_KEY=""

AWS_S3_REGION=""
AWS_S3_BUCKET_NAME=""
AWS_S3_ACCESS_KEY=""
AWS_S3_SECRET_KEY=""

STRIPE_SECRET_KEY=""
STRIPE_PUBLIC_KEY=""
STRIPE_WEBHOOK_SECRET=""
```

## Migrate the Database

```bash
npm run db:generate # Generate the migrations
npm run db:push # Apply changes to the database
```

## Run Development Server

Open `http://localhost:3000` in your browser to see the app in action.

```bash
npm run dev
```
