# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Nano Banana is a Next.js 15 landing page for an AI image editor product. It's a marketing/showcase site built with React 19, TypeScript, and modern UI libraries. The project demonstrates the capabilities of "Nano Banana" - an AI-powered image editing tool that uses natural language prompts.

## Commands

### Development
```bash
npm run dev          # Start development server (Next.js dev mode)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run Next.js linter
```

Note: ESLint and TypeScript errors are ignored during builds (see [next.config.mjs:3-7](next.config.mjs#L3-L7)).

## Architecture

### Tech Stack
- **Framework**: Next.js 15.2.4 (App Router with React Server Components)
- **React**: Version 19
- **Styling**: Tailwind CSS v4.1.9 with PostCSS
- **UI Components**: Extensive shadcn/ui component library + Radix UI primitives
- **Fonts**: Geist Sans & Geist Mono
- **Analytics**: Vercel Analytics

### Project Structure

```
app/
├── layout.tsx        # Root layout with fonts, metadata, and analytics
├── page.tsx          # Home page - composes all sections
└── globals.css       # Main styles with theme and custom CSS variables

components/
├── [section].tsx     # Page sections (hero, features, editor-section, etc.)
└── ui/               # Reusable shadcn/ui components

lib/
└── utils.ts          # cn() utility for className merging

hooks/
├── use-mobile.ts     # Mobile breakpoint detection
└── use-toast.ts      # Toast notification management

public/               # Static assets (images, logos)
```

### Component Architecture

The landing page follows a **sectioned layout pattern**. The main [app/page.tsx](app/page.tsx) file imports and composes individual section components in order:

1. `Header` - Navigation
2. `Hero` - Main value proposition
3. `EditorSection` - Interactive demo (prompt input + image upload)
4. `Features` - Feature highlights
5. `Showcase` - Example gallery
6. `Testimonials` - Social proof
7. `FAQ` - Questions
8. `Footer` - Links and info

Each section component is self-contained in [components/](components/) and handles its own state and layout.

### Styling System

**Custom Theme Colors**: The project uses a custom "banana" theme with two primary brand colors defined in [app/globals.css](app/globals.css):
- `--banana-yellow: oklch(0.85 0.18 95)` - Primary brand yellow
- `--banana-dark: oklch(0.65 0.15 85)` - Darker variant

These are accessible via Tailwind classes: `bg-banana-yellow`, `text-banana-yellow`, `border-banana-yellow`, etc.

**Design System**:
- Uses Tailwind CSS v4 with PostCSS plugin (`@tailwindcss/postcss`)
- shadcn/ui "new-york" style variant
- CSS variables for theming (light/dark mode support via `next-themes`)
- OKLCH color space for all theme colors
- Custom animations via `tw-animate-css` package

### Path Aliases

Configured in both [tsconfig.json](tsconfig.json) and [components.json](components.json):
```typescript
@/*           // Root directory
@/components  // components/
@/lib         // lib/
@/hooks       // hooks/
@/ui          // components/ui/
```

### Key Implementation Details

1. **Client Components**: Interactive sections like `EditorSection` use `"use client"` directive for state management (image upload, prompt input).

2. **Image Optimization**: Disabled in [next.config.mjs:10](next.config.mjs#L10) (`images.unoptimized: true`), likely for static export compatibility.

3. **Form Handling**: Uses `react-hook-form` + `zod` for form validation (installed but not yet implemented in current sections).

4. **Responsive Design**: All components use mobile-first responsive design with Tailwind breakpoints (sm, md, lg).

### Adding New Sections

When adding a new landing page section:
1. Create component in [components/](components/) directory
2. Import and add to [app/page.tsx](app/page.tsx) in the desired order
3. Use existing sections as templates for consistent styling
4. Apply `banana-yellow`/`banana-dark` colors for brand consistency
5. Follow the pattern: section wrapper with `py-20` → container → content grid

### Working with shadcn/ui Components

The project uses shadcn/ui components from [components/ui/](components/ui/). To add new components:
```bash
npx shadcn@latest add <component-name>
```

All components use the `cn()` utility from [lib/utils.ts](lib/utils.ts) for conditional className merging.
