---
title: Essential resources for UI development
description: Official docs and curated links that match the NexusOrbit stack — Next.js, MUI, forms, and tooling.
---

# Essential resources for modern UI development

This project is built around **Next.js (App Router)** and **Material UI (MUI)** with **Emotion** for styling—not Tailwind CSS or shadcn/ui. The references below are chosen to match that stack and accelerate work on **NexusOrbit**-style SaaS UIs.

## What this codebase uses (quick map)

| Layer          | Libraries                                                                                                                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework      | [Next.js](https://nextjs.org/docs), React 19                                                                                                                                                                   |
| UI & layout    | [@mui/material](https://mui.com/material-ui/getting-started/), [@mui/icons-material](https://mui.com/material-ui/material-icons/), [`@mui/material-nextjs`](https://mui.com/material-ui/integrations/next-js/) |
| Styling        | [@emotion/react](https://emotion.sh/docs/introduction), [@emotion/styled](https://emotion.sh/docs/styled)                                                                                                      |
| Dates          | [@mui/x-date-pickers](https://mui.com/x/react-date-pickers/) with [date-fns](https://date-fns.org/)                                                                                                            |
| Icons (inline) | [lucide-react](https://lucide.dev/) (e.g. login form affordances)                                                                                                                                              |
| Forms          | [react-hook-form](https://react-hook-form.com/), [@hookform/resolvers](https://github.com/react-hook-form/resolvers) + [Zod](https://zod.dev/)                                                                 |
| Feedback       | [Sonner](https://sonner.emilkowal.ski/) toasts                                                                                                                                                                 |

Use these docs first when extending dashboards, auth screens, or marketing layouts.

---

## Official documentation (start here)

- **[Next.js Documentation](https://nextjs.org/docs)** — App Router, `metadata`, Server Actions, and deployment.
- **[React Documentation](https://react.dev/)** — Components, hooks, and concurrent patterns used across the app.
- **[MUI Material UI](https://mui.com/material-ui/getting-started/)** — Components, theming (`ThemeProvider`), and the `sx` prop.
- **[MUI + Next.js](https://mui.com/material-ui/integrations/next-js/)** — Cache provider, SSR, and App Router integration.
- **[MUI X Date Pickers](https://mui.com/x/react-date-pickers/)** — Calendar/time inputs aligned with `@mui/x-date-pickers` in `package.json`.
- **[Emotion](https://emotion.sh/docs/introduction)** — How CSS-in-JS works alongside MUI.

---

## Components, patterns, and examples

- **[MUI Templates & examples](https://mui.com/material-ui/getting-started/templates/)** — Dashboard, marketing shells, and sign-in/sign-up layouts you can adapt (replace or merge with existing layout components).
- **[MUI Icons](https://mui.com/material-ui/material-icons/)** — Searchable set matching `@mui/icons-material`.

For **Lucide**, see **[lucide.dev](https://lucide.dev/)** — useful for crisp stroke icons alongside MUI.

---

## Forms, validation, and UX

- **[React Hook Form](https://react-hook-form.com/get-started)** — Controlled performance and resolver integration.
- **[Zod](https://zod.dev/)** — Schema validation aligned with `@/lib/zod-schemas` and RHF resolvers.

---

## Theming & design consistency

Your global theme lives under **`src/theme`** (consume via MUI **`ThemeProvider`** in `layout`). For reference:

- **[MUI Customization](https://mui.com/material-ui/customization/how-to-customize/)** — Theme overrides, palette, typography.
- **[Default theme viewer](https://mui.com/material-ui/customization/default-theme/)** — Explore tokens and breakpoints.

`appConfig.colors.primary` in **`src/config.ts`** is used in places like auth provider branding; keep product color and MUI theme in sync when you rebrand.

---

## Email & rich content (optional UI-adjacent)

- **[React Email](https://react.email/)** / **[`@react-email/components`](https://www.npmjs.com/package/@react-email/components)** — Matches transactional templates under **`src/components/mails`**.

---

## If you also use Tailwind or shadcn elsewhere

This repository does **not** depend on **Tailwind CSS** or **shadcn/ui**. Mixing them with MUI is possible but adds two styling models; for this codebase, prefer **MUI + Emotion** unless you are intentionally standardizing on a different stack in a fork.

---

## Staying current

Pin major versions in **`package.json`** and read each library’s **migration guide** when upgrading (especially **Next.js**, **MUI v7**, and **React 19**). That keeps UI behavior and TypeScript types aligned with this project’s setup.
