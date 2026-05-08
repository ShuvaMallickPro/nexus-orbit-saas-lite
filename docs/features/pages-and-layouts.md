---
outline: deep
---

# Pages and Layouts

A guide to structuring your application's pages and layouts for public, protected, and subscription-based content.

In Next.js, a `page.tsx` file creates the specific content for a URL, while a `layout.tsx` file creates a shared interface that wraps around multiple pages. Layouts are especially effective for managing access to different sections of your site.

## Publicly Accessible Pages (Static)

Static pages are open to all visitors and do not require a user to be logged in. These are ideal for marketing content, such as your `homepage` or `"About Us"` page.

### Example:

> **⚠️** **SEO for Static Pages** For any public page, it's crucial to configure its SEO settings. Use the helpers in the `libs` directory to set metadata like titles and descriptions. Remember to also include the new page in `app/sitemap.ts` to ensure search engines can find it. Always customize the SEO tags for each page.

::: code-group

```tsx [⚛️ app/example/page.tsx]
// No special imports needed for protection
import { Button } from "@/components/ui/button";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";
import Image from "next/image";

// Optionally define metadata
export const metadata: Metadata = constructMetadata({
  title: "Example | NextSaaSPilot",
  description: "Explore Static page, How it looks",
  openGraph: {
    type: "website",
    // pass the image other wise default opengraph will work.
    // images: [
    //  {
    //    url: "/images/example-og.png",
    //    width: 1200,
    //   height: 630,
    //    alt: "NextSaaSPilot example",
    //  },
    // ],
    siteName: "NextSaaSPilot",
  },
  keywords: ["example page", "static page"],
  canonicalUrlRelative: "/example",
});

export default function StaticPage() {
  return (
    <main className="min-h-screen p-12 pb-24 text-center">
      <section className="max-w-xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold">Welcome!</h1>
        <p className="text-lg">Discover the amazing features we offer.</p>
        {/* Example image */}
        <Image
          src="/placeholder.svg" // Replace with actual image path
          alt="Placeholder Feature Image"
          width={500}
          height={250}
          className="rounded-lg mx-auto bg-muted"
        />
        <Button size="lg">Get Started</Button>
      </section>
    </main>
  );
}
```

:::

## Protected Routes (Authentication Required)

Protected routes are only accessible to users who are logged in. Access can be restricted in two primary ways: by protecting an entire folder of pages with a layout, or by protecting a single page individually.

#### Protecting a Group of Pages with a Layout

This is the most common and efficient method for protecting an entire section of your application, like a user dashboard.

> **⚠️** **How Layout Protection Works**: The `layout.tsx` file acts as a guard. It verifies if a user is signed in. If they are not, it immediately redirects them to the login page (configured in `appConfig.auth.login`). This check happens before any of the actual page content in that folder is loaded. Therefore, any page inside this layout can operate on the assumption that the user is authenticated.

**Example: Protecting the `/dashboard/*` route**

### Protecting an Individual Page

This method is useful when a single page needs to be private, but it's located in a folder with other public pages.

> **⚠️** **How Page Protection Works**: In this case, the access check is performed directly inside the `page.tsx` file. The surrounding layout can remain public, but visiting this specific page's URL will trigger an authentication check and redirect if the user is not logged in.

**Example: Protecting a single page**

::: code-group

```tsx [app/protected/layout.tsx]
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { appConfig } from "@/lib/app-config";

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export default async function ProtectedLayout({
  children,
}: ProtectedLayoutProps) {
  const user = await getCurrentUser();

  if (!user) {
    redirect(appConfig.auth.login); // Redirect to login if not authenticated
  }

  // User is authenticated, render the layout and children
  return (
    <div className="min-h-screen flex flex-col">
      {/* You could add a dashboard-specific header/sidebar here */}
      <main className="flex-grow p-8">{children}</main>
      {/* You could add a dashboard-specific footer here */}
    </div>
  );
}
```

```tsx [app/some-area/protected-page/page.tsx]
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { appConfig } from "@/lib/app-config";

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export default async function ProtectedLayout({
  children,
}: ProtectedLayoutProps) {
  const user = await getCurrentUser();

  if (!user) {
    redirect(appConfig.auth.login); // Redirect to login if not authenticated
  }

  // User is authenticated, render the layout and children
  return (
    <div className="min-h-screen flex flex-col">
      {/* You could add a dashboard-specific header/sidebar here */}
      <main className="flex-grow p-8">{children}</main>
      {/* You could add a dashboard-specific footer here */}
    </div>
  );
}
```

:::
