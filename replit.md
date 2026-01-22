# CRM Application

## Overview

This is a full-stack Customer Relationship Management (CRM) application built with React frontend and Express backend. The application provides sales teams with tools to manage leads, contacts, companies, deals, and activities through a modern, responsive interface with dark/light theme support.

## Recent Changes (January 2026)

- Fixed TypeScript compilation errors for nullable form fields using `value={field.value || ""}`
- Added missing `Users` icon import in contacts.tsx
- Fixed Express route parameter type casting with `const id = req.params.id as string` for all CRUD endpoints
- All core features verified working: Companies, Contacts, Leads, Deals, Activities, Dashboard, Search, Theme toggle

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark modes)
- **Build Tool**: Vite for development and production builds

The frontend follows a page-based architecture with reusable components:
- Pages located in `client/src/pages/` handle route-specific logic
- Shared components in `client/src/components/` including a comprehensive UI library
- Custom hooks in `client/src/hooks/` for authentication and common utilities

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Authentication**: Replit Auth integration using OpenID Connect (OIDC)
- **Session Management**: PostgreSQL-backed sessions via connect-pg-simple

The backend follows a modular structure:
- `server/routes.ts` - API route definitions for CRM entities
- `server/storage.ts` - Data access layer with typed interfaces
- `server/db.ts` - Database connection configuration
- `server/replit_integrations/auth/` - Authentication module

### Data Model
Core entities include:
- **Users** - Authentication users with profiles
- **Companies** - Business accounts
- **Contacts** - Individual people linked to companies
- **Deals** - Sales opportunities with pipeline stages
- **Leads** - Prospect tracking with status workflows
- **Activities** - Logged interactions (calls, emails, meetings, notes)

### API Design
RESTful API endpoints under `/api/` prefix:
- CRUD operations for all CRM entities
- CSV import/export functionality
- Global search across entities
- Authentication endpoints for user management

### Build System
- Development: Vite dev server with HMR, proxied through Express
- Production: Vite builds static assets, esbuild bundles server code
- Database migrations managed via Drizzle Kit

## External Dependencies

### Database
- **PostgreSQL** - Primary database accessed via `DATABASE_URL` environment variable
- **Drizzle ORM** - Type-safe database queries and schema management

### Authentication
- **Replit Auth** - OIDC-based authentication requiring `ISSUER_URL`, `REPL_ID`, and `SESSION_SECRET` environment variables
- **Passport.js** - Authentication middleware with OpenID Connect strategy

### UI Libraries
- **Radix UI** - Accessible component primitives (dialogs, dropdowns, forms, etc.)
- **Recharts** - Data visualization for dashboard and reports
- **Lucide React** - Icon library

### Key NPM Packages
- `@tanstack/react-query` - Async state management
- `react-hook-form` with `zod` - Form handling and validation
- `drizzle-zod` - Schema validation integration
- `date-fns` - Date formatting utilities
- `class-variance-authority` - Component variant styling