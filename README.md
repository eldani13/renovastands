# RENOVA - Next.js Website

A modern, responsive website for RENOVA, a company specializing in exhibition stands, scenography, and furniture rental for events.

## 🚀 Features

- **Modern Design**: Clean, minimalist design with black, white, and yellow color scheme
- **Responsive**: Fully responsive design that works on all devices
- **Internationalization**: Support for Spanish (ES) and English (EN)
- **Interactive Components**: Lightbox gallery, carousels, tabs, accordions
- **TypeScript**: Full TypeScript support for better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **shadcn/ui**: High-quality, accessible UI components

## 📁 Project Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx              # Homepage
│   │   ├── stands/page.tsx       # Stands page with tabs
│   │   ├── escenografia/page.tsx # Scenography page
│   │   ├── mobiliario/page.tsx # Furniture rental page
│   │   ├── galeria/page.tsx      # Gallery with lightbox
│   │   ├── nosotros/page.tsx     # About us page
│   │   ├── contacto/page.tsx     # Contact & quote page
│   │   ├── pqrs/page.tsx         # PQRS page
│   │   └── layout.tsx            # Locale layout
│   ├── globals.css               # Global styles
│   └── layout.tsx                # Root layout
├── components/
│   ├── forms/
│   │   └── quote-form.tsx        # Quote request form
│   ├── layout/
│   │   ├── navbar.tsx            # Navigation bar
│   │   ├── footer.tsx            # Footer
│   │   └── language-switcher.tsx # Language selector
│   └── ui/                       # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── carousel.tsx
│       ├── lightbox.tsx
│       ├── rating.tsx
│       └── ...
├── lib/
│   └── utils.ts                  # Utility functions
└── i18n.ts                       # Internationalization config
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RENOVA
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Dependencies

### Core Dependencies
- **Next.js 14**: React framework with App Router
- **React 18**: JavaScript library for building user interfaces
- **TypeScript**: Static type checking
- **Tailwind CSS**: Utility-first CSS framework
- **next-intl**: Internationalization for Next.js

### UI Components
- **@radix-ui/react-***: Accessible, unstyled UI primitives
- **lucide-react**: Beautiful & consistent icons
- **class-variance-authority**: CSS-in-TS variants API
- **tailwind-merge**: Merge Tailwind CSS classes
- **tailwindcss-animate**: Animation utilities

## 🌍 Internationalization

The website supports two languages:
- **Spanish (ES)** - Default language
- **English (EN)** - Secondary language

Translation files are located in:
- `messages/es.json` - Spanish translations
- `messages/en.json` - English translations

## 🎨 Design System

### Colors
- **Primary**: Black (#000000)
- **Secondary**: White (#FFFFFF)
- **Accent**: Yellow (#FFC107)

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 400, 500, 600, 700

### Components
All components follow the shadcn/ui design system with custom RENOVA branding.

## 📱 Pages Overview

### Homepage (`/`)
- Hero section with call-to-action buttons
- Services overview (3 main services)
- Featured categories with images
- Project carousel
- Client testimonials with ratings
- Quick quote form
- Brand logos section
- Final CTA section

### Stands (`/stands`)
- Tabbed interface (Simple, Basic, Advanced, Custom)
- Product cards with specifications and pricing
- "How we work" process steps
- Features section with benefits
- FAQ accordion

### Scenography (`/escenografia`)
- Grid layout with 4 categories:
  - Stages (Tarimas)
  - Acrylics (Acrílicos)
  - Screens (Pantallas)
  - Modulation (Modulación)
- Product cards for each category
- Features and process sections

### Furniture (`/mobiliario`)
- Three main categories:
  - Chairs (Sillas)
  - TVs (Televisores)
  - Furniture (Muebles)
- Product cards with daily pricing
- Service packages
- Popular package deals

### Gallery (`/galeria`)
- Masonry grid layout
- Category filters (All, Stands, Scenography, Furniture)
- Lightbox with navigation
- Statistics section
- Responsive design for mobile and desktop

### About Us (`/nosotros`)
- Company history and mission
- Team member profiles
- Timeline of milestones
- Company values
- Statistics

### Contact (`/contacto`)
- Comprehensive contact form
- Contact information cards
- Office locations
- FAQ section
- Map placeholder

### PQRS (`/pqrs`)
- PQRS type selection (Questions, Complaints, Claims, Suggestions)
- Detailed form with file upload
- Customer rights information
- Alternative contact methods

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Code Style
- ESLint + Prettier configuration
- TypeScript strict mode
- Consistent component structure
- Responsive design patterns

## 🚀 Deployment

The project is ready for deployment on platforms like:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Digital Ocean App Platform**

### Build Command
```bash
npm run build
```

### Environment Variables
No environment variables required for basic functionality. Add as needed for:
- Contact form submissions
- Analytics
- Third-party integrations

## 📄 License

This project is proprietary software for RENOVA company.

## 🤝 Contributing

This is a private project. For internal development:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit for review
5. Merge to main branch

## 📞 Support

For technical support or questions about this project, contact the development team.

---

**Built with ❤️ for RENOVA - Transforming events since 2010**
