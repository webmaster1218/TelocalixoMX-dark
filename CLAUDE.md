# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Telocalizo MX is a B2B landing page for a Mexican GPS tracker distribution company. The site targets wholesale distributors and emphasizes immediate availability, technical support, and competitive pricing as key differentiators.

## Commands

```bash
# Development (runs on port 3001)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Architecture

### Technology Stack
- **Framework**: Next.js 16.0.8 with App Router
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS v3.4.18 with custom CSS animations
- **Icons**: Lucide React
- **Animations**: Custom CSS with Intersection Observer API, Framer Motion installed but not actively used
- **Fonts**: Inter (Google Fonts) with Geist as system fallback

### Project Structure
```
src/
├── app/                # Next.js App Router
│   ├── globals.css     # Global styles, custom CSS classes, and animations
│   ├── layout.tsx      # Root layout with font configuration
│   └── page.tsx        # Main page with hero animation hook
├── components/         # React components (all 'use client')
│   ├── Hero.tsx        # Landing hero with AIDA marketing framework
│   ├── Navbar.tsx      # Navigation with smooth scroll
│   ├── ProductCarousel.tsx  # Auto-playing product carousel
│   ├── Beneficios.tsx  # Distributor benefits section
│   ├── ContactForm.tsx # B2B contact form with validation
│   ├── Footer.tsx      # Site footer with contact information
│   ├── HyperspeedBackground.tsx # Canvas-based animated background
│   └── WhatsAppButton.tsx # Fixed WhatsApp contact button
└── hooks/
    └── useAnimations.ts # Reusable scroll and load animations
```

### Design System
- **Primary Brand Color**: Orange (#ff8e5e) used throughout for CTAs and highlights
- **Secondary Brand Color**: Dark orange (#ff6b35) for hover states
- **Background**: Dark theme (#020202) with high contrast for readability
- **Typography**: Inter font, title-gradient effect for main headings

### Key Implementation Patterns

1. **Animation Architecture**:
   - Elements use `.hero-animate` class for staggered load animations
   - Scroll reveal animations with `.scroll-reveal`, `.scroll-reveal-left`, `.scroll-reveal-right`
   - Intersection Observer with threshold: 0.1 for performance
   - All animations managed through `useAnimations` hook

2. **Component Structure**:
   - All components are client-side ('use client' directive)
   - Consistent pattern of props interfaces where needed
   - Mobile-first responsive design with Tailwind breakpoints
   - Dark theme variants for all components

3. **Navigation**:
   - Smooth scroll to sections using hash links (#inicio, #productos, #beneficios, #contacto)
   - Offset calculations to account for fixed navbar height
   - Mobile hamburger menu with state management

4. **Product Carousel**:
   - Auto-play every 5 seconds with pause on hover/touch
   - Touch gestures support for mobile devices
   - State management for current slide and animation transitions
   - Navigation indicators with active state styling

5. **B2B Form Handling**:
   - Form validation with controlled components
   - State management for submission status
   - Wholesale-focused fields (empresa, volumen)
   - Terms acceptance requirement

## Business Context

- **Target Audience**: Wholesale GPS tracker distributors in Mexico
- **Value Proposition**: 90% recovery rate, immediate stock in CDMX/Puebla/León, IFT certification
- **CTA Strategy**: 10% discount on first order (minimum 10 units)
- **Contact Methods**: Phone (+52 56 3542 3613), WhatsApp with pre-filled message, contact form

## Development Notes

- Development server runs on port 3001 (configured in package.json)
- Path alias `@/*` maps to `./src/*`
- Canvas background animation may impact performance on low-end devices
- WhatsApp button uses fixed positioning with z-index management
- All sections have proper IDs for smooth scroll navigation
- Mobile-first approach with responsive breakpoints at md and lg