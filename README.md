# Chevy Silverado Special Primary School

A warm, responsive school website designed to introduce families to the learning approach, community, events, and admissions process at Chevy Silverado Special Primary School.

## Highlights

- Distinctive illustrated homepage with a playful classroom-inspired visual system
- Responsive navigation and mobile-first layouts
- Sections for school values, learning programs, community life, upcoming events, and admissions
- Accessible semantic markup, keyboard-friendly controls, and reduced-motion support
- SEO metadata and contact-ready admissions calls to action

## Technology

- [TanStack Start](https://tanstack.com/start)
- React 19 and TypeScript
- TanStack Router
- Vite
- Tailwind CSS 4 and custom CSS
- Lucide React icons
- Netlify

## Run Locally

```bash
npm install
npm run dev
```

The Vite development server runs on port 3000. To run with Netlify platform emulation:

```bash
netlify dev --port 8889
```

## Project Structure

```text
src/
  routes/
    __root.tsx    Root document and metadata
    index.tsx     School homepage
  router.tsx      TanStack Router configuration
  styles.css      Global design system and responsive styles
public/           Static assets
netlify.toml      Netlify build configuration
```

## Production

Netlify runs `vite build` and publishes the generated `dist/client` directory.
