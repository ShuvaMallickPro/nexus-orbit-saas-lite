---
outline: deep
---

# Deploying to Vercel

Learn how to deploy your SaaS application using Vercel.

Since Vercel is the creator of Next.js, deploying your SaaS application on their platform is a straightforward and highly integrated process.

## Deployment Steps

1. **Link Your Git Repository**:

   - Begin by signing into your Vercel account.
   - On your dashboard, click `"Add New..."` and select `"Project"`.
   - Connect Vercel to your preferred Git provider (like `GitHub, GitLab, or Bitbucket`) and choose the repository for your SaaS project.

2. **Configure Your Project**:

   - Vercel will automatically identify that your project uses `Next.js` and apply the correct framework settings.
   - The build commands and output directories are typically `pre-configured` correctly, so you usually won't need to modify these `default settings`.

3. **Add Environment Variables**:

   - In the project setup screen, find and expand the `"Environment Variables"` section. You can also add these later by navigating to Project `Settings > Environment Variables`.
   - Carefully add all the required variables listed in your `.env` file, such as `DATABASE_URL, NEXTAUTH_SECRET, and RESEND_API_KEY`.
   - Crucially, ensure these variables are assigned to the Production environment. You can also set different values for Preview or Development environments if needed.

4. **Deploy Your Application**:

   - Click the `"Deploy"` button to start the build and deployment process.
   - After a few moments, your application will be live and accessible through a Vercel-provided subdomain `(e.g., your-app-name.vercel.app)`.

## Connecting a Custom Domain

Vercel simplifies the process of using your own domain:

1. **Navigate to Domain Settings**: From your project's dashboard in `Vercel`, go to `Settings` and then `Domains`.
2. **Add Your Domain**: Type your custom domain name (like `your-saas.com`) into the input field and click `"Add"`.
3. **Update DNS Records**: Vercel will show you the necessary `DNS configuration`. You have two main options:
   - Point your domain's nameservers to Vercel's (this is the recommended method).
   - Alternatively, you can keep your existing nameservers and add the specific A or CNAME records `Vercel` provides.
4. **Verification & SSL**: As soon as your DNS changes have propagated, Vercel will automatically verify your domain ownership and issue a free SSL certificate for it.

From this point on, every time you push changes to the connected Git branch, Vercel will automatically trigger a new deployment to update your live application.
