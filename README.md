# Tecnigrano - Corporate Website

A full-stack web application for Tecnigrano, a Mexican grain processing and export company.

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Radix UI
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Build Tool**: Vite

## Prerequisites

- Node.js 20 or higher
- npm or yarn

## Installation

1. Clone or download the repository

2. Install dependencies:
```bash
npm install
```

## Building for Local/Static Hosting

To build the project for local use or static hosting (without Replit-specific dependencies):

### Option 1: Static Website Build (Recommended for simple hosting)

```bash
npx vite build --config vite.config.local.ts
```

This will generate static files in the `dist/` folder that you can host on any static server (Netlify, Vercel, GitHub Pages, Apache, Nginx, etc.).

To preview the static build locally:
```bash
npx vite preview --config vite.config.local.ts
```

### Option 2: Full-Stack Build (With backend)

If you need the contact form functionality with the backend:

1. Set up environment variables:
```env
DATABASE_URL=postgresql://username:password@host:port/database
```

2. Build the project:
```bash
npm run build
```

3. Start the production server:
```bash
npm start
```

## Running in Development Mode

For development with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (full-stack) |
| `npm start` | Run production server |
| `npm run check` | TypeScript type checking |
| `npm run db:push` | Push database schema changes |

## Static Build Commands

| Command | Description |
|---------|-------------|
| `npx vite build --config vite.config.local.ts` | Build static website |
| `npx vite preview --config vite.config.local.ts` | Preview static build |

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions
│   │   └── pages/         # Page components
│   └── public/            # Static assets (images, etc.)
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data storage layer
├── shared/                 # Shared code between frontend and backend
│   └── schema.ts          # Zod schemas and types
├── vite.config.local.ts   # Vite config for local builds
└── package.json
```

## Important Notes

### For Static Hosting
- The contact form will NOT work in static mode (requires backend)
- All other features (gallery, navigation, animations) work perfectly
- Use `vite.config.local.ts` for building outside of Replit

### For Full-Stack Hosting
- Requires PostgreSQL database
- Set `DATABASE_URL` environment variable
- Use `npm run build` and `npm start`

## Features

- Responsive corporate website
- Hero section with automatic image slider
- Services showcase
- Grain products gallery with filtering
- Export countries section
- Contact form with validation
- SEO optimized

## License

MIT
