---
outline: deep
---

# Get Started

Your all-in-one foundation for building modern SaaS applications

## Launch your ideal SaaS product in minutes 🚀

This guide will walk you through the setup process to help you quickly launch and tailor your SaaS application to fit your needs.

## Built-in Features

NextSaaSPilot comes pre-equipped with all the essential features you need to get started right away:

<div class="grid grid-cols-12 gap-6 py-5 ">
  <FeatureCard
    icon="🔒"
    title="Authentication"
    description="Google OAuth integration"
    className="col-span-full lg:col-span-6 xl:col-span-4 border-gray-700"
  />

<FeatureCard
    icon="💳"
    title="Payments"
    description="Stripe-powered subscriptions and checkout experience"
     className="col-span-full lg:col-span-6 xl:col-span-4"
  />

<FeatureCard
    icon="🗃️"
    title="Database"
    description="MongoDB database managed through Prisma ORM"
    className="col-span-full lg:col-span-6 xl:col-span-4"
  />

<FeatureCard
icon="📧"
title="Email"
description="Transactional emails via Resend with customizable React templates"
className="col-span-full lg:col-span-6 xl:col-span-4 border-gray-700"
/>

<FeatureCard
    icon="💾"
    title="Storage"
    description="Effortless file and image storage using Cloudinary"
     className="col-span-full lg:col-span-6 xl:col-span-4"
  />

<FeatureCard
    icon="✍️"
    title="Blog"
    description="Fully featured blogging system powered by MDX"
    className="col-span-full lg:col-span-6 xl:col-span-4"
  />

</div>

## Start a Local Server

1. In your terminal, run the following commands one-by-one:

```bash [Terminal]
git clone https://github.com/nabedkhan/nextsaaspilot.git [YOUR_APP_NAME]
cd [YOUR_APP_NAME]
npm install
git remote remove origin
npm run dev
```

> **💡** ...and that’s just the beginning — it includes many time-consuming yet critical features every SaaS application needs.

2. Rename `.env` to `.env.[custom-name]` :

```md [Terminal]
mv .env .env.[custom-name]
```

3. Open `http://localhost:3000` to see your site. And voila!

## Configuration File

All app-level settings can be managed in `src/config.ts`. Each configuration key is clearly documented to explain its purpose and usage. Be sure to review it carefully — this file serves as the foundation of your application.

## Environment Variables

Rename the `.env` file to `.env.[custom-name]` Change `AUTH_SECRET` to anything else (15 characters minimum). The file content should look like this:

```md [Terminal]
# Base URL for authentication callbacks and redirects

AUTH_URL="http://localhost:3000"

# Use to encrypt JWT tokens and sign cookies and generate a secure random string

# Generate SECRET using this https://auth-secret-gen.vercel.app/

AUTH_SECRET=""

# Browse DB doc for detailed setup instructions and configuration options

DATABASE_URL=""

# For detailed setup instructions and configuration options

AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

# Browse Resend doc for detailed setup instructions and configuration options

AUTH_RESEND_KEY=""

# Browse AWS S3 doc for detailed setup instructions and configuration options

AWS_REGION=""
AWS_S3_BUCKET_NAME=""
AWS_ACCESS_KEY=""
AWS_SECRET_KEY=""

# Browse Stripe doc for detailed setup instructions and configuration options

STRIPE_SECRET_KEY=""
STRIPE_PUBLIC_KEY=""
STRIPE_WEBHOOK_SECRET=""
```

Check out the `Ship Mode` guide to ship your saas in minutes.
