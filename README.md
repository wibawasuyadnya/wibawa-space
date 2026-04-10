# wibawa.space

Personal portfolio and blog website built with Next.js, Sanity CMS, and GSAP animations.

## Tech Stack

- **Framework:** Next.js 13 (Pages Router)
- **CMS:** Sanity Studio
- **Styling:** Tailwind CSS, Styled Components, MUI
- **Animations:** GSAP, Framer Motion
- **Email:** Brevo (Sendinblue)
- **Analytics:** Vercel Analytics, Google Analytics
- **PWA:** next-pwa with Workbox

## Prerequisites

- Node.js 18+
- npm or bun

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/aguswibawa/wibawa-space.git
   cd wibawa-space
   ```

2. Copy the environment file and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Sanity Studio

The Sanity CMS studio lives in the `sanity/` directory. To run it:

```bash
cd sanity
npm install
npm run dev
```

## Docker

```bash
docker compose up
```

This starts the app on port 3000.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## Project Structure

```
src/
  pages/         # Next.js pages (index, blog, 404, maintenance)
  sections/      # Page sections (Hero, About, Project, Blog, Contact, Tools)
  components/    # Reusable UI components
  layout/        # Layout wrappers
  styles/        # Global styles
  assets/        # Static images
  context/       # React context providers
  data/          # Static data
  types/         # TypeScript types
  utils/         # Utility functions
sanity/          # Sanity Studio (CMS schemas and config)
public/          # Static assets and PWA files
```

## Environment Variables

See `.env.example` for required variables.

## License

Private
