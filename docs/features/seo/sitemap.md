---
outline: deep
---

# Sitemap Management

An overview of how to manage the automatically generated sitemap for your project.

## Sitemap (sitemap.xml)

NextSaaSPilot takes advantage of Next.js's native capability to automatically create a dynamic `sitemap.xml` file for your website.

## Automatic Generation

A new sitemap is generated each time your application is built, such as when you deploy it. This process is designed to be smart and comprehensive, automatically including:

- **Static Pages**: All standard pages created within the app folder (e.g., `your homepage, about page, etc.`).
- **Dynamic Routes**: If you use features like the Blog or Documentation, the sitemap generator, found at `app/sitemap.ts`, is already set up to fetch and add URLs for every published post and document. These content-heavy sections are vital for search engine optimization (SEO) and making your site easy to find.

This automated system ensures that search engines are always provided with a current list of all indexable pages on your site, eliminating the need for manual updates.

## Making Customizations

Although the automated process handles most requirements, you may need to add new URLs or adjust the generation logic from time to time.

- **Adding URLs**: You can add custom URLs by editing the `app/sitemap.ts` file directly. Find the array that collects all the URL objects and insert your new entry, matching the established format:

```tsx
{
  url: 'https://yourdomain.com/your-custom-page',
  lastModified: new Date(),
  changeFrequency: 'monthly', // optional
  priority: 0.8, // optional
}
```

- **Adjusting Logic**: If you add new sections with dynamic routes (`e.g., a portfolio or case studies`), you will need to update the code in `app/sitemap.ts` to fetch and format the URLs for these new routes.

## Why a Sitemap is Important?

A sitemap serves as a guide for search engines like Google and Bing. It assists them in several key ways:

- **Discovering Pages**: It helps them efficiently locate all the important pages on your website, particularly those that might be hard to find through regular crawling.
- **Understanding Site Structure**: It gives them a clearer picture of your website's layout and hierarchy.
- **Indexing Content Faster**: It helps ensure that new and updated content, such as recent blog posts, is discovered and indexed more quickly.

## How to Submit Your Sitemap

After deploying your site, your sitemap will be accessible at `https://yourdomain.com/sitemap.xml`.

It is highly recommended to submit this URL to the webmaster tools of major search engines:

- **Google Search Console**: After adding your site as a property, go to the "Sitemaps" section, type in `sitemap.xml`, and click `"Submit"`.
- **Bing Webmaster Tools**: Similar process; add your site and submit the `sitemap.xml` URL.

Taking this step helps search engines crawl and index your website more effectively.
