# Overview

This is a full-stack web application for Tecnigrano, a Mexican grain processing and export company. The application is built with a React frontend and Express.js backend, featuring a modern corporate website with contact form functionality. The system uses TypeScript throughout and implements a clean separation between frontend, backend, and shared code through a monorepo structure.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Radix UI with shadcn/ui component library
- **Styling**: Tailwind CSS with custom corporate color scheme
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM
- **Validation**: Zod schemas shared between frontend and backend
- **Session Management**: In-memory storage with fallback to PostgreSQL
- **Development**: Hot reload with Vite integration

## Database Design
- **ORM**: Drizzle with PostgreSQL dialect
- **Schema**: Single `contacts` table for contact form submissions
- **Migration Strategy**: Schema-first approach with Drizzle Kit
- **Connection**: Neon Database serverless PostgreSQL

# Key Components

## Shared Schema
- Centralized data validation using Zod
- Type-safe data transfer between frontend and backend
- Contact form schema with validation rules

## Frontend Components
- **Navigation**: Sticky header with smooth scrolling to sections
- **Hero Section**: Full-screen hero with call-to-action
- **Services Section**: Grid layout showcasing grain processing services
- **Contact Form**: Validated form with privacy policy acceptance
- **UI Components**: Comprehensive shadcn/ui component library

## Backend Services
- **Contact API**: RESTful endpoints for contact form submission
- **Storage Layer**: Abstracted storage interface with in-memory implementation
- **Error Handling**: Centralized error handling with proper HTTP status codes

# Data Flow

1. **Contact Form Submission**:
   - User fills out contact form on frontend
   - Form data validated using shared Zod schema
   - POST request sent to `/api/contact` endpoint
   - Backend validates data and stores contact information
   - Success/error response returned to frontend
   - Toast notification displayed to user

2. **Static Content Delivery**:
   - Vite serves static assets in development
   - Express serves built assets in production
   - SEO-optimized HTML with meta tags

# External Dependencies

## Frontend Dependencies
- **UI Framework**: React ecosystem with hooks
- **Styling**: Tailwind CSS with PostCSS
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date operations
- **HTTP Client**: Native fetch with TanStack Query wrapper

## Backend Dependencies
- **Database**: Neon Database (PostgreSQL-compatible)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Session Store**: connect-pg-simple for PostgreSQL session storage
- **Build**: esbuild for production bundling

## Development Tools
- **TypeScript**: Strict type checking across entire stack
- **ESLint/Prettier**: Code formatting and linting
- **Vite**: Development server with HMR
- **Replit Integration**: Development environment optimization

# Deployment Strategy

## Development Environment
- **Platform**: Replit with Node.js 20 runtime
- **Database**: PostgreSQL 16 module
- **Port Configuration**: Internal port 5000, external port 80
- **Hot Reload**: Vite development server with Express middleware

## Production Build
- **Frontend**: Vite build to `dist/public` directory
- **Backend**: esbuild bundle to `dist/index.js`
- **Assets**: Static file serving through Express
- **Environment**: NODE_ENV-based configuration

## Database Setup
- **Development**: Automatic schema push with `npm run db:push`
- **Production**: Migration-based deployment
- **Connection**: Environment variable `DATABASE_URL` required

# Changelog

Changelog:
- June 16, 2025. Initial setup
- June 17, 2025. Added dedicated Grains section with animated statistics, product showcase, and quality process highlights
- June 17, 2025. Fixed Google Maps links with simplified format to avoid recurring 'pb' parameter errors
- June 17, 2025. Improved statistics cards animations by separating numbers and "TON" units on different lines
- June 17, 2025. Corrected footer grains to match actual company products (Garbanzo, Frijol Higuera, Frijol Reyna, Frijol Pinto)
- June 17, 2025. Enhanced navigation with blue header links and improved visibility
- June 17, 2025. Implemented SEO optimization with logo_seo.png for social media previews and search engines
- January 23, 2025. Updated grain quality metric from 85% purity to 100% export quality
- January 23, 2025. Revised services: Compra de Granos, Limpieza, Conservación, Almacenaje, Comercialización
- January 23, 2025. Updated contact phones: Nacional +52 668 173 3672, Internacional +52 668 111 0024
- January 23, 2025. Reorganized statistics: Comercialización 25K TON, Capacidad Criba 20K TON, Almacenamiento Total 18K TON with brand color coding
- January 23, 2025. Added new product "Mitades de Garbanzo" to grains section and footer
- January 23, 2025. Combined Almacenaje and Conservación services, added Logística for grain movement
- January 23, 2025. Implemented automatic hero background slider with 5 images cycling every 3 seconds

# User Preferences

Preferred communication style: Simple, everyday language.