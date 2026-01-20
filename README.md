# Tecnigrano - Corporate Website

A full-stack web application for Tecnigrano, a Mexican grain processing and export company.

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Radix UI
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Build Tool**: Vite

## Prerequisites

- Node.js 20 or higher
- PostgreSQL database
- npm or yarn

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL=postgresql://username:password@host:port/database
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tecnigrano
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npm run db:push
```

## Running the Project

### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Production Build

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run check` | TypeScript type checking |
| `npm run db:push` | Push database schema changes |

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions
│   │   └── pages/         # Page components
│   └── public/            # Static assets
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data storage layer
├── shared/                 # Shared code between frontend and backend
│   └── schema.ts          # Zod schemas and types
└── package.json
```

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
