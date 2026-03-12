# Muhammad P Portfolio (React + Vite)

A personal portfolio website built with React and Vite.

## Sections

- Header navigation
- Hero intro
- About
- Projects
- Contact form (mailto pre-filled draft)
- Footer

## Tech Stack

- React 19
- Vite 7
- CSS (component-scoped files + global styles)
- ESLint

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Scripts

- `npm run dev` - start local development server
- `npm run build` - create production build in `dist/`
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint

## Project Structure

```text
src/
  App.jsx
  App.css
  index.css
  components/
    header/
    hero/
    about/
    projects/
    contact/
    footer/
```

## Customize Content

Edit these files to update portfolio details:

- `src/components/header/Header.jsx` - name/branding and nav
- `src/components/hero/Hero.jsx` - title and intro text
- `src/components/about/About.jsx` - about content
- `src/components/projects/Projects.jsx` - project cards and links
- `src/components/contact/Contact.jsx` - contact behavior and email target
- `src/components/footer/Footer.jsx` - footer contact details

## Notes

- Contact form currently uses `mailto:` to open the user email client.
- For real form delivery, replace it with an API-backed endpoint (Formspree, Netlify Forms, or custom backend).
