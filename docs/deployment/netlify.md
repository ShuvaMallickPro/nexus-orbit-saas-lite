---
outline: deep
---

# Deploying to Netlify

A guide on how to deploy your SaaS application using Netlify.

Publishing your SaaS application on Netlify is a simple process, as the platform automatically recognizes Next.js projects and applies the appropriate build configurations for you.

## Deployment Steps

1. **Link Your Git Repository**:
   - Start by logging into your Netlify account or creating a new one.
   - From the main dashboard, select "`Add new site`" and then choose `"Import an existing project"`.
   - Authorize a connection to your Git provider `(e.g., GitHub, GitLab)` and select the repository where your SaaS project is located.
2. **Confirm Build Configuration**:
   - In most cases, Netlify will correctly identify your project as a Next.js application and automatically set the build command `(e.g., npm run build)` and publish directory (to .next).
   - These settings are generally correct by default and do not require modification.
3. **Set Environment Variables**:
   - Navigate to your site's configuration dashboard: `Site settings > Build & deploy > Environment`.
   - Here, you must add all the environment variables that are listed in your .env.example file (`like DATABASE_URL, NEXTAUTH_SECRET, etc.`).
   - It is essential that these values are correctly configured for your application to work properly in a live production environment.
4. **Begin the Deployment**:
   - Press the "Deploy site" button to initiate the build and deployment pipeline.
   - After the process finishes, your application will be available at a unique Netlify subdomain (`like your-project.netlify.app`), which you can later replace with a custom domain.

Your NextSaaSPilot application is now deployed on `Netlify`. From now on, any new commits pushed to your main branch will automatically trigger a new deployment, keeping your site up-to-date.

## Connecting a Custom Domain

Once deployed, you can easily switch from the default Netlify subdomain to your own branded domain.

1. **Access Domain Management**: In the dashboard for your site on Netlify, go to Site settings and then select `Domain management`.
2. **Provide Your Domain**: Click the `"Add a domain"` button and type in the custom domain you want to use (`e.g., your-saas.com`).
3. **Configure Your DNS**: Follow the on-screen instructions from Netlify. Typically, this requires one of two actions:
   - Change your domain's nameservers to the ones provided by Netlify (this is the recommended approach and enables automatic SSL).
   - Alternatively, create specific DNS records (`such as A or CNAME records`) with your domain registrar to point your domain to Netlify's servers.
4. **Await Propagation**: It may take some time for DNS changes to take effect globally (this can be anywhere from a few minutes to 48 hours). Once Netlify detects that the DNS records are correctly configured, it will automatically secure your site with an SSL certificate.
