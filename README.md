# Eternal Grace Fellowship - Church Website

A modern, full-featured church website for Eternal Grace Fellowship in Jos, Nigeria.

## Features

### Core Pages
- **Homepage**: Hero worship imagery, service times, upcoming events, and member testimonials
- **Sermons Library**: Searchable sermon archive with video/audio downloads and filtering
- **Events Calendar**: Interactive event listings with RSVP registration forms
- **Online Giving**: Secure donation platform with multiple payment methods
- **Member Portal**: Authentication system for member dashboard access
- **Ministries**: Overview of all church ministry departments
- **About**: Church story, leadership, vision, mission, and beliefs

### Technical Stack

**Frontend**
- React 18 with TypeScript
- Tailwind CSS for responsive styling
- React Router for navigation
- Shadcn/ui component library
- Custom design system with semantic tokens

**Design Features**
- Custom color palette: Deep indigo (divine), warm amber (hope)
- Professional typography: Playfair Display + Inter
- Smooth animations and transitions
- Fully responsive mobile-first design
- SEO optimized meta tags

### API Integration Ready

The frontend is built to connect to Django REST API endpoints. TypeScript interfaces and API service layer are included in:
- `src/types/api.ts` - Data type definitions
- `src/services/api.ts` - API call functions

Configure your Django backend URL in `REACT_APP_API_URL` environment variable.

### Endpoints Expected

```
/api/sermons/          - GET sermons list
/api/events/           - GET events, POST registrations
/api/donations/        - POST donations, GET history
/api/auth/login/       - POST authentication
/api/auth/register/    - POST new member registration
/api/users/profile/    - GET/PATCH user profile
/api/ministries/       - GET ministries list
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Environment Variables

Create a `.env` file:
```
REACT_APP_API_URL=http://localhost:8000/api
```

## Future Backend Integration

When connecting to Django:
1. Update API_BASE_URL in `src/services/api.ts`
2. Implement JWT token management
3. Connect payment gateway (Stripe/Paystack)
4. Set up CORS on Django backend
5. Deploy both frontend and backend

## Project Structure

```
src/
├── assets/          - Images and static files
├── components/      - Reusable UI components
│   ├── ui/         - Shadcn components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── pages/          - Route pages
├── services/       - API integration
├── types/          - TypeScript definitions
├── hooks/          - Custom React hooks
└── lib/            - Utility functions
```

## Design System

Colors are defined using CSS custom properties in `src/index.css`:
- `--primary`: Deep indigo for divine trust
- `--secondary`: Warm amber for hope
- `--muted`: Soft grays for backgrounds

All components use semantic tokens for consistent theming.

## License

© 2024 Eternal Grace Fellowship. All rights reserved.
