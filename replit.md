# TG Parser - Telegram Channel Parsing & Broadcasting Web App

## Overview

TG Parser is a SaaS web application for parsing Telegram channels and performing targeted broadcasts. The application enables users to discover channels by filtering criteria (city, category, member count), parse active audience members based on engagement metrics, and send broadcasts to users or channels. Built as a Telegram Web App integration, it provides a native-like experience within the Telegram ecosystem.

**Core Features:**
- Channel discovery and parsing with advanced filters
- Audience parsing based on engagement (likes, comments)
- Broadcasting messages to users or channels
- Activity tracking and statistics dashboard
- Telegram Web App integration for seamless user experience

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with TypeScript as the primary UI framework
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component System:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Dark mode as the default theme with Telegram brand integration
- Custom color palette inspired by Linear, Vercel, and Telegram's design language

**State Management:**
- TanStack Query (React Query) for server state management and API caching
- Local React state for component-level state
- Custom hooks for reusable logic (translations, mobile detection)

**Design Rationale:**
The architecture favors a modern SaaS dashboard aesthetic with clear information hierarchy. The choice of shadcn/ui provides consistency while maintaining flexibility, and TanStack Query eliminates the need for complex state management libraries by handling server state efficiently.

### Backend Architecture

**Server Framework:**
- Express.js as the HTTP server
- Node.js runtime with ES modules
- TypeScript for type safety across the full stack

**Storage Layer:**
- MemStorage class implements an in-memory storage interface as the default
- Storage abstraction (IStorage interface) allows swapping implementations
- Designed to be database-agnostic with CRUD methods for entities

**API Design:**
- RESTful API structure with `/api` prefix for all application routes
- JSON request/response format
- Centralized error handling middleware
- Request logging with duration tracking

**Rationale:**
The backend uses a simple Express server with a storage abstraction layer. Currently implements in-memory storage, but the interface pattern allows seamless migration to a database solution (PostgreSQL with Drizzle ORM is configured but not yet integrated). This approach enables rapid prototyping while maintaining production-ready architecture.

### Database Schema Design

**ORM & Migration:**
- Drizzle ORM configured for PostgreSQL
- Type-safe schema definitions with Zod validation
- Migration support via drizzle-kit

**Core Tables:**
1. **users** - Telegram user profiles with subscription status
2. **parsing_sessions** - Records of channel parsing operations with filters and results
3. **broadcasts** - Broadcast campaigns with delivery statistics

**Schema Rationale:**
The schema separates concerns between user management, parsing operations, and broadcasting activities. JSONB fields for filters allow flexible storage of dynamic filter criteria without schema changes. UUID primary keys provide scalability and distributed system compatibility.

### External Dependencies

**Telegram Integration:**
- Telegram Web App SDK (@twa-dev/sdk) for native app features
- Haptic feedback, theme integration, and WebApp lifecycle management
- User authentication via Telegram's initData
- Deep linking support for channel/user interactions

**Database & Connection Pooling:**
- Neon Serverless PostgreSQL (@neondatabase/serverless) as the database provider
- WebSocket-based connection pooling optimized for serverless environments
- Connection pooling via pg-simple for session management

**UI & Visualization:**
- Recharts for statistics visualization and charts
- date-fns for date formatting and manipulation (with Russian locale support)
- Lucide React for iconography (consistent design system)

**Form Management:**
- React Hook Form for form state management
- Zod schemas for validation via @hookform/resolvers
- Type-safe form handling throughout the application

**Internationalization:**
- Custom i18n implementation with Russian translations
- Translation hook (useTranslate) for accessing localized strings
- Structured translation files organized by feature area

**Development Tools:**
- Replit-specific plugins for hot module replacement and error overlays
- ESBuild for server-side bundling in production
- TypeScript strict mode for maximum type safety

**Design Rationale:**
External dependencies are carefully chosen to support the Telegram ecosystem integration while maintaining modern development practices. Neon Serverless is selected for its compatibility with serverless deployments and WebSocket pooling. The custom i18n solution avoids heavy library overhead for the single-language (Russian) requirement.