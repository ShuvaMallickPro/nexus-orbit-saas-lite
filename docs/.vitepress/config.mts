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
        text: "Introduction",
        collapsed: true,
        items: [
          {
            text: "",
            collapsed: false,
            items: [{ text: "Get Started", link: "/introduction/get-started" }],
          },
          {
            text: "",
            collapsed: false,
            items: [
              {
                text: "Project Structure",
                link: "/introduction/project-structure",
              },
            ],
          },
        ],
      },

      {
        text: "Core Features",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "Authentication",
                collapsed: true,
                items: [
                  {
                    text: "Credential Based",
                    link: "/core-features/authentication/credential-based",
                  },
                  {
                    text: "Google OAuth",
                    link: "/core-features/authentication/google-oauth",
                  },
                ],
              },
              {
                text: "Database",
                collapsed: true,
                items: [
                  {
                    text: "MongoDB",
                    link: "/core-features/databases/mongo-db",
                  },
                  {
                    text: "PostgreSQL",
                    link: "/core-features/databases/postgre-sql",
                  },
                ],
              },
              {
                text: "Storage",
                collapsed: true,
                items: [
                  {
                    text: "AWS S3",
                    link: "/core-features/storage/aws-s3",
                  },
                  {
                    text: "Cloudinary",
                    link: "/core-features/storage/cloudinary",
                  },
                ],
              },
              {
                text: "Payments",
                link: "/core-features/payment",
              },

              {
                text: "Emails",
                link: "/core-features/emails",
              },
              {
                text: "SEO",
                link: "/core-features/seo",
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
            items: [{ text: "Vercel", link: "/deployment/vercel" }],
          },
        ],
      },

      {
        text: "Resources",
        collapsed: true,
        items: [
          {
            text: "",
            collapsed: false,
            items: [{ text: "References", link: "/resources/references" }],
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
      message: "Built with Nexus Orbit",
      copyright: "© 2026 Nexus Orbit",
    },
  },
});
