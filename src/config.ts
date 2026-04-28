export const APP_DEFAULT_PATH = "/";

/** Replace via `NEXT_PUBLIC_YOUR_PAYMENT_URL` / চেকআউট লিঙ্ক */
export const YOUR_PAYMENT_URL =
  process.env.NEXT_PUBLIC_YOUR_PAYMENT_URL ?? "https://YOUR_PAYMENT_URL";

export const appConfig = {
  /** ============================================
   * App name used for branding and SEO
   * ============================================
   */
  appName: "NexusOrbit",

  /** ============================================
   * Short description for SEO tags (can be overwritten)
   * ============================================
   */
  appTagline: "Next.js SaaS Boilerplate",

  /** ============================================
   * Detailed app description for SEO purposes
   * ============================================
   */
  appDescription:
    "A comprehensive Next.js SaaS boilerplate with authentication, payments, and modern UI components. Build scalable web applications faster with pre-configured features including Stripe payments, Resend email service, social login, and more.",

  /** ============================================
   * Domain name without protocol or trailing slash
   * ============================================
   */
  domainName: "https://nexus-orbit-saas-lite.vercel.app/",

  /** ============================================
   * Full URL based on environment
   * ============================================
   */
  domainUrl:
    // process.env.NODE_ENV === "production" ? "https://NexusOrbit.com" : "http://localhost:3000",
    process.env.AUTH_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ??
    (process.env.NODE_ENV === "production"
      ? "https://nexus-orbit-saas-lite.vercel.app"
      : "http://localhost:3000"),

  /** ============================================
   * Color configuration
   * @property {string} primary - Primary color
   * ============================================
   */
  colors: {
    primary: "#6366f1"
  },

  /** ============================================
   * Authentication route configuration
   * @property {string} login - Login route
   * @property {string} register - Sign up route
   * @property {string} newUser - Route for new users after first-time signup
   * @property {string} afterLogout - Route after sign out
   * @property {string} afterLogin - Route after login
   * @property {number} maxAge - Maximum age of the session in seconds
   * @property {string} secret - Secret for signing the session
   * ============================================
   */

  auth: {
    login: "/login",
    register: "/register",
    newUser: "/dashboard/billing",
    afterLogout: "/",
    afterLogin: "/dashboard",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    secret: process.env.AUTH_SECRET
  },

  /** ============================================
   * Email configuration using Resend
   * @property {string} subdomain - Subdomain for sending emails (remove if not applicable)
   * @property {string} fromNoReply - 'From' field for magic login links
   * @property {string} fromAdmin - 'From' field for other emails (e.g., abandoned carts, updates)
   * @property {string} supportEmail - Support email shown to customers (leave empty if not needed)
   * @property {string} resendKey - Resend API key
   * ============================================
   */
  resend: {
    subdomain: "resend",
    fromNoReply: `NexusOrbit <noreply@nexusorbit.com>`,
    fromAdmin: `Shuva at NexusOrbit <shuva@nexusorbit.com>`,
    supportEmail: "support@nexusorbit.com",
    resendKey: process.env.AUTH_RESEND_KEY
  },

  /** ============================================
   * Stripe payment configuration
   * @property {number} trailPeriod - Trial period in milliseconds (30 days). Change 30 to according to your days.
   * @property {object[]} plans - Payment plan configurations
   * @property {string} plans[].priceId - Price ID based on environment
   * @property {number} plans[].price - Price of the plan
   * @property {number} plans[].anchorPrice - Anchor price of the plan
   * @property {string} plans[].title - Title of the plan
   * @property {string} plans[].mode - Payment mode (payment or subscription)
   * ============================================
   */

  stripe: {
    /** Lite preview only uses plans for UI display */
    trailPeriod: 7 * 24 * 60 * 60 * 1000,
    plans: [
      {
        price: 99,
        title: "Starter",
        mode: "subscription" as "payment" | "subscription",
        priceId: "price_1TGOK6EfGZY0WB4zgPKjiJsY"
      },
      {
        price: 149,
        title: "Pro",
        mode: "subscription" as "payment" | "subscription",
        priceId: "price_1TGOKfEfGZY0WB4zBR2xzgMi"
      },
      {
        price: 499,
        title: "Lifetime",
        mode: "payment" as "payment" | "subscription",
        priceId: "price_1TGOKtEfGZY0WB4z1pqQOz9N"
      }
    ]
  },

  /** ============================================
   * Cloudinary configuration
   * ============================================
   */
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET
  },

  /**
   * Sales / Upgrade link for lite preview (alias of YOUR_PAYMENT_URL) / সেলস লিঙ্ক
   */
  salesLink:
    process.env.NEXT_PUBLIC_SALES_LINK ??
    process.env.NEXT_PUBLIC_YOUR_PAYMENT_URL ??
    YOUR_PAYMENT_URL
};
