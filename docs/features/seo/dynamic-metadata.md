---
outline: deep
---

# Dynamic Metadata

Learn how to configure SEO and metadata using provided helper functions.

## How Dynamic Metadata is Configured

NextSaaSPilot is equipped with a powerful system for managing dynamic metadata that is automatically applied to essential parts of the application:

- **Layouts**
- **Landing Page**
- **Blog Pages** (including the main list and individual articles)
- **Documentation Pages**

Adding metadata to any new pages you create is also simple, thanks to the helper functions provided. This guide will show you how the system is put together.

NextSaaSPilot uses helper functions from the `lib/metadata.ts` file to make setting up SEO metadata and viewport configurations easier across the application. This leverages the file-based metadata features introduced in Next.js 15.

## Page Metadata (constructMetadata)

The `constructMetadata` function is used to create a complete `Metadata` object for a specific page. By default, it automatically populates:

- The standard `title`, `description`, `keywords`, and `applicationName` from your `app-config.ts` file.
- Default Open Graph and Twitter card meta tags, which will use the images at `/app/opengraph-image.png` and `/app/twitter-image.png` if they are present.
- A `metadataBase` URL that is set based on your domainName and the current environment.

**How to Use It:**

Import and export `metadata` from your `page.tsx` files using this helper.

::: code-group

```tsx [⚛️ app/some-page/page.tsx]
import { constructMetadata } from "@/lib/seo/metadata";

// Export the generated metadata
export const metadata = constructMetadata({
  // Override the default page title
  title: "Specific Page Title | NextSaaSPilot",
  // Recommended: Provide a canonical URL relative to your domain
  canonicalUrlRelative: "/some-page",
  // You can also override other default values
  // description: "A custom description for this specific page.",
});

export default function SomePage() {
  return <div>Page Content</div>;
}
```

:::

> **ℹ️** **Tips**: While the function provides sensible defaults, it is **strongly recommended** that you define a unique title and `canonicalUrlRelative` for every page to maximize SEO effectiveness.

**Available Options:**

You can customize the output by passing an object to `constructMetadata` with any of the following optional properties:

::: code-group

```tsx [ts: lib/metadata.ts]
interface createMetadataOptions {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrlRelative?: string;
  extraTags?: Record<string, string>;
  authors?: Array<{ name: string; url?: string }>;
  openGraph?: {
    url?: string;
    title?: string;
    locale?: string;
    siteName?: string;
    description?: string;
    type?: "website" | "article" | "profile";
    images?: Array<{
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }>;
  };
}
```

:::

## Global Viewport Configuration (getViewportMetadata)

The `getViewportMetadata` function produces the standard viewport settings that are recommended for building responsive websites.

**How to Use It:**

This function is generally called and exported only once from the root layout file (`/app/layout.tsx`) to ensure it applies to the entire application.

::: code-group

```tsx [⚛️ app/layout.tsx]
import type { Viewport } from "next";
import { getViewportMetadata } from "@/lib/metadata";

// Export viewport settings
export const viewport: Viewport = getViewportMetadata();

// ... rest of your layout component
```

:::

Using this helper ensures that all pages in your application share a consistent viewport configuration.
