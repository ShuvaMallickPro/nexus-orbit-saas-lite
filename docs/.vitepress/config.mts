import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: "en-US",
  title: "Nexus Orbit Doc",
  description: "SaaS Documentation",
  base: "/",
  head: [["link", { rel: "icon", href: "/favicon.ico" }]],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    search: {
      provider: "local",
    },
    logo: "/logo.svg",

    sidebar: [
      {
        text: "Setup",
        collapsed: true,
        items: [
          {
            text: "",
            collapsed: false,
            items: [{ text: "Get Started", link: "/setup/get-started" }],
          },
          {
            text: "",
            collapsed: false,
            items: [
              { text: "Project Structure", link: "/setup/project-structure" },
            ],
          },
        ],
      },

      {
        text: "Features",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "Auth",
                collapsed: true,
                items: [
                  {
                    text: "Google OAuth",
                    link: "/features/auth/google-oauth",
                  },
                  {
                    text: "Email Auth",
                    link: "/features/auth/email-auth",
                  },
                  // {
                  //   text: "Magic Link",
                  //   link: "/features/auth/magic-link",
                  // },
                ],
              },
              { text: "Databases", link: "/features/databases/mongo-db" },
              {
                text: "Payments",
                link: "/features/payments/stripe",
              },

              {
                text: "Emails",
                link: "/features/emails/resend",
              },
              {
                text: "Storage AWS",
                link: "/features/storage/aws-s3-storage",
              },
              { text: "Error Handling", link: "/features/error-handling" },
              {
                text: "SEO",
                collapsed: true,
                items: [
                  {
                    text: "Dynamic Metadata",
                    link: "/features/seo/dynamic-metadata",
                  },
                  {
                    text: "Sitemap",
                    link: "/features/seo/sitemap",
                  },
                ],
              },

              {
                text: "Pages and Layouts",
                link: "/features/pages-and-layouts",
              },
              {
                text: "API Routes",
                link: "/features/api-routes",
              },
              { text: "Server Actions", link: "/features/server-actions" },
              {
                text: "Schema Validation",
                link: "/features/schema-validation",
              },
            ],
          },
        ],
      },

      {
        text: "Deployment",
        collapsed: true,
        items: [
          {
            text: "",
            collapsed: false,
            items: [
              { text: "Vercel", link: "/deployment/vercel" },
              { text: "Netlify", link: "/deployment/netlify" },
            ],
          },
        ],
      },

      {
        text: "Extras",
        collapsed: true,
        items: [
          {
            text: "",
            collapsed: false,
            items: [{ text: "References", link: "/extras/references" }],
          },
        ],
      },
    ],

    nav: [
      { text: "Live Demo", link: "https://nexus-orbit/" },
      { text: "Get Nexus Orbit", link: "https://nexus-orbit/" },
    ],

    // socialLinks: [
    //   { icon: "github", link: "https://github.com/NextSaaSPilot" },
    //   { icon: "discord", link: "https://discord.com/invite/NextSaaSPilot" },
    // ],

    footer: {
      message: "Built with SaaS Kit",
      copyright: "© 2025 SaaS Kit",
    },
  },
});
