# VoltSense - Smart Home Energy Monitor

A responsive, accessible 3-page marketing website for VoltSense, a fictional smart home energy monitoring product. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎨 Design System

### Color Tokens
- **Primary Green**: `#00e676` - Main brand color for CTAs and highlights
- **Primary Dark**: `#00c965` - Hover states and darker accents
- **Secondary**: `#1a1a2e` - Headers and primary text
- **Gray Scale**: 50-900 scale for backgrounds and text hierarchy

### Typography Scale
- **Headings**: Bold weight (700), tight line-height (1.2)
  - H1: 3rem (mobile: 2.25rem)
  - H2: 2.25rem (mobile: 1.875rem)
  - H3: 1.875rem (mobile: 1.5rem)
- **Body**: System font stack, 1.6 line-height
- **Buttons**: Semi-bold (600), 1.125rem

### Spacing System
- XS: 0.5rem (8px)
- SM: 0.75rem (12px)
- MD: 1rem (16px)
- LG: 1.5rem (24px)
- XL: 2rem (32px)
- 2XL: 3rem (48px)
- 3XL: 4rem (64px)

### Component Library

#### Buttons
- `.btn-primary` - Solid green button with hover lift effect
- `.btn-secondary` - Outlined button with fill on hover

#### Cards
- `.card` - Standard card with shadow and hover animation
- `.feature-card` - Lighter shadow for feature grids

#### Form Elements
- `.input-field` - Text inputs with focus states
- `.textarea-field` - Multi-line text input

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Design-Arena-Gens/agentic-47157adb.git
cd agentic-47157adb
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
agentic-47157adb/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── contact/
│   │   └── page.tsx              # Contact page
│   ├── features/
│   │   └── page.tsx              # Features page
│   ├── globals.css               # Global styles & design system
│   ├── layout.tsx                # Root layout with header/footer
│   └── page.tsx                  # Home page
├── components/
│   ├── Header.tsx                # Navigation header
│   └── Footer.tsx                # Site footer
├── public/
│   └── images/
│       ├── logo.svg              # VoltSense logo
│       ├── icon-*.svg            # Feature icons
│       └── favicon.ico           # Site favicon
├── README.md                     # This file
├── ACCESSIBILITY.md              # Accessibility documentation
└── LIGHTHOUSE.md                 # Performance metrics
```

## 🌐 Pages

### Home (/)
- **Hero Section**: Main headline with CTA button
- **Social Proof**: Trusted company logos
- **How It Works**: 3-step process explanation
- **Feature Highlight**: Key benefits with visual illustration

### Features (/features)
- **Core Features Grid**: 6 feature cards with icons
- **Comparison Table**: VoltSense vs competitors
- **Technical Section**: MQTT API payload example
- **CTA Section**: Final conversion prompt

### Contact (/contact)
- **Contact Information**: Email, phone, office location
- **Contact Form**: Validated form with API integration
- **FAQ Section**: Common questions and answers

## 🔌 API Endpoints

### POST /api/contact
Handles contact form submissions with validation.

**Request Body:**
```json
{
  "name": "string (required, max 100 chars)",
  "email": "string (required, valid email)",
  "company": "string (optional, max 100 chars)",
  "message": "string (required, 10-1000 chars)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Your message has been received. We will contact you soon!"
}
```

## 🎯 Design Decisions

### Technology Choices
- **Next.js 15**: Modern React framework with App Router for optimal performance
- **TypeScript**: Type safety for better development experience
- **Tailwind CSS**: Utility-first CSS with custom design tokens
- **Server Components**: Improved performance and SEO

### Design Philosophy
- **Mobile-First**: All components designed for mobile, then scaled up
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation
- **Performance**: Optimized images, code splitting, static generation
- **User Experience**: Smooth animations, clear CTAs, intuitive navigation

### Code Architecture
- Custom CSS classes for reusable components
- CSS variables for consistent theming
- Modular component structure
- Type-safe API routes with validation

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎨 Assets

All SVG assets are custom-designed and include:
- VoltSense logo with brand colors
- Feature icons (monitor, battery, home, chart, automation, security)
- Favicon for browser tab

## 🔧 Development Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create optimized production build
- `npm start` - Serve production build
- `npm run lint` - Run ESLint for code quality

## 📝 License

This is a demo project created for design showcase purposes.

## 👥 Author

Generated by DesignArena AI Agent for Design Arena Founders (@grxxce)

## 🔗 Links

- [Live Demo](https://agentic-47157adb.vercel.app)
- [GitHub Repository](https://github.com/Design-Arena-Gens/agentic-47157adb)
- [Devin Run](https://app.devin.ai/sessions/9bfaabf55bc4416cb822e35ee3139d3d)
