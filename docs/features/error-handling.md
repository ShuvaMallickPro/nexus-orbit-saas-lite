---
outline: deep
---

# Error Handling

This document explains how NextSaaSPilot manages errors within the application and its API.

NextSaaSPilot is designed to handle both rendering errors on the user's device and issues that occur on the server during API requests.

## Handling Client-Side Errors (app/error.tsx)

When a JavaScript error happens in the user's browser during rendering, Next.js uses a file-based system to manage it gracefully.

- **File Path**: `app/error.tsx`
- **Purpose**: This file serves as a global fallback for the entire application, catching any unhandled errors that occur on the client side.
- **What the User Sees**: Instead of a broken interface, the user is shown a friendly error page.

This page generally contains:

- A notification that something went wrong.
- An option to refresh the page.
- A <SupportButton /> for easy access to help.

## Handling "Not Found" 404 Errors (app/not-found.tsx)

When a user tries to access a page that doesn't exist, a specific "Not Found" component is displayed.

- **File Path**: `app/not-found.tsx`
- **Purpose**: This component is automatically rendered by Next.js when a URL does not correspond to any defined route.
- **What the User Sees**: What the User Sees: A clear `404 page` is shown, which typically includes branding, navigation, and a `<SupportButton />`.

<!-- ## Support Feature on Error Pages

The `<SupportButton />` component is integrated into both the `app/error.tsx` and `app/not-found.tsx` files to provide users with immediate help.

- **Standard Function**: By default, the button opens the user's email client with the pre-filled support address (as configured in the `Customer Support` section).
- **With Crisp Integration**: If the `Crisp Live Chat` feature is enabled, the support button will first attempt to launch the Crisp chat widget. This gives users a direct line to live support when they run into problems -->
