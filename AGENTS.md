# Project Guide

## Overview

This repository contains the public website for Chevy Silverado Special Primary School. It is a responsive, single-page marketing site focused on the school community, learning programs, events, and admissions.

## Technology

- TanStack Start and TanStack Router
- React 19 with TypeScript
- Vite 7
- Tailwind CSS 4 plus custom global CSS
- Lucide React icons
- Netlify deployment through the TanStack Start Vite plugin

## Architecture

- `src/routes/__root.tsx` defines the root HTML shell, metadata, fonts, and shared stylesheet.
- `src/routes/index.tsx` contains the complete homepage structure and its small interactive mobile navigation state.
- `src/styles.css` contains the design system, responsive layouts, illustrations, animations, and component styling.
- `src/router.tsx` configures the generated TanStack Router route tree.
- `public/` contains static browser assets.
- `netlify.toml` defines the Netlify build and local development settings.

## Design System

The visual language is inspired by school notebooks, cut paper, classroom art, and printed editorial layouts. Core colors are defined as CSS custom properties at the top of `src/styles.css`. Fraunces is the display face, and DM Sans is the body face.

The hero school scene and community imagery are intentionally built with CSS shapes and inline SVG rather than remote image assets. This keeps the page fast, reliable, and visually consistent.

## Coding Conventions

- Use TypeScript and functional React components.
- Keep route components in `src/routes/` and follow TanStack file-based routing conventions.
- Use PascalCase for components and camelCase for variables and functions.
- Prefer semantic HTML and descriptive accessibility labels.
- Reuse CSS custom properties instead of introducing one-off color values.
- Preserve the existing responsive breakpoints and reduced-motion behavior.
- Use Lucide icons rather than emoji or text glyphs for interface icons.
- Keep content data near the page when it is small and page-specific; extract it only when reused.

## Local Development

Install dependencies with `npm install`, then run `npm run dev`. Netlify local emulation can be started with `netlify dev --port 8889` when platform behavior is required.

## Deployment Notes

Netlify builds the app with `vite build` and publishes `dist/client`. The generated TanStack route tree is created by the router plugin during development and builds; do not edit generated route-tree files manually.
