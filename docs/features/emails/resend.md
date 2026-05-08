---
outline: deep
---

# Email: Resend

Setting Up Email with Resend

NextSaaSPilot comes pre-configured to use Resend for sending emails. While you’re free to integrate a different email provider, using an email service is essential for delivering features like magic links, verification emails, and other transactional messages.

## Setup Process

1. **Create an Account**: Sign up for a free account at [Resend](https://resend.com/).
2. **Add a Custom Domain**: Go to the `Domains` section in the Resend dashboard and `click + Add Domain`.
   It's best practice to use a dedicated subdomain like `mail.yourdomain.com` or `resend.yourdomain.com` to improve email deliverability.
3. **Verify DNS Records**: Resend will provide a set of DNS records. Add these to your DNS provider (`e.g., Cloudflare, Vercel, Namecheap`). Once added, return to the Resend dashboard and click `Verify DNS Records`. DNS updates may take a few minutes to propagate.
4. **Generate an API Key**: Head over to the `API Keys` section and click + `Create API Key`. Give it a meaningful name like `Production Key` or `NextSaaSPilot` and leave the default permissions unchanged. Click `Add` to generate the key.
5. **Store the API Key**: Copy the API key immediately—it will only be shown once. Then, add it to your local or production environment as: `.env` (`AUTH_RESEND_KEY="key.."`)

::: code-group

```tsx [>_ .env.local]
AUTH_RESEND_KEY = re_xxxxxxxxxxxxxxxxxxxx;
```

:::

## Configuration

Ensure your `config.ts` (or equivalent config file) reflects your Resend setup, particularly the `from` addresses and `supportEmail`:

::: code-group

```tsx [ts: lib/config.ts (snippet)]
export const appConfig = {
  // ... other configs
  resend: {
    // Optional: Subdomain configured for sending emails (must match DNS setup)
    subdomain: "resend",

    // Required: Used as the sender address for system-generated emails (e.g., magic links)
    fromNoReply: `YourAppName <noreply@resend.yourdomain.com>`,

    // Required: Sender address for general communication (e.g., announcements, newsletters)
    fromAdmin: `Your Name at YourAppName <yourname@resend.yourdomain.com>`,

    // Support contact email for users to reach out
    supportEmail: "support@yourdomain.com",

    // Required: Resend API key loaded from environment variables
    resendKey: process.env.AUTH_RESEND_KEY,
  },
  // ... other configs
};
```

:::

> **Important Configuration**: Make sure to replace `fromNoReply`, `fromAdmin`, and `supportEmail` with real email addresses from your verified domain. The `subdomain` field is optional but should align with the domain or subdomain you verified in Resend and set up in your DNS records.

## Sending Emails

NextSaaSPilot uses a unified utility (such as sendEmail in lib/resend.ts) that leverages the Resend API—through the official resend npm package—to send emails built with React Email.

## Receiving Emails

At this time, Resend does not offer direct support for receiving emails.

To manage email replies, make sure the `reply_to` field is properly configured during email sending. Typically, the shared `sendEmail` function takes care of this by assigning `reply_to` to the `supportEmail` specified in your `app-config.ts` file.

## Checklist to Prevent Emails from Landing in Spam (Resend)

- **Domain Verification**: Confirm that your sending domain or subdomain has been fully verified within your Resend account.
- **DNS Configuration**: Ensure that SPF, DKIM, and DMARC DNS records are correctly set up—Resend will guide you through this process during domain configuration.
- **Use a Subdomain**: It's highly advisable to send emails from a dedicated subdomain (e.g., `mail.yourdomain.com` or `resend.yourdomain.com`) to protect and manage your email-sending reputation separately.
- **Maintain Sender Reputation**: Improve your deliverability by:
  - Sending relevant and anticipated messages.
  - Addressing bounces and complaints without delay.
  - Gradually warming up new domains or IPs if sending large volumes.
- **Email Content Quality**: Avoid including spammy text, an overload of links, misleading subject lines, or large file attachments.
- **Clean Email Lists**: Keep your subscriber list updated by regularly removing invalid or unengaged email addresses.
- **Include Unsubscribe Option**: Every email should contain a clear, accessible unsubscribe link for recipients.
