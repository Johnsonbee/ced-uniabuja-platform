# CED Frontend - Centre for Entrepreneurship Development

A production-ready React frontend for the CED training management platform at UniAbuja.

## Features

### Student Portal
- Browse available vocational courses with real-time enrollment status
- Register for course offerings with capacity validation
- View batch information and enrolled courses
- Mark attendance using session codes
- View published scores with practical/theory/test breakdown

### Facilitator Portal
- View assigned course offerings
- Generate attendance codes and mark student attendance
- Enter and publish scores (save as draft or publish)
- View student lists per offering

### Admin Portal
- Manage course catalog (25 vocational skills)
- Create and manage training batches with status lifecycle
- Create course offerings within batches
- Assign facilitators to offerings
- View all students and facilitators
- Monitor attendance and scores across all courses
- Analytics dashboard with enrollment trends and performance metrics

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first styling
- **React Router v6** - Client-side routing
- **TanStack Query (React Query)** - Server state management
- **Zustand** (via React Query) - Client state
- **Lucide React** - Icons
- **date-fns** - Date formatting
- **react-hot-toast** - Notifications
- **Recharts** - Charts (ready for analytics)
- **Framer Motion** - Animations

## Project Structure

```
ced-frontend/
├── public/
│   └── ced-logo.svg
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components (Button, Card, Modal, etc.)
│   │   ├── layout/       # Layout components (Navbar, DashboardLayout, etc.)
│   │   ├── student/      # Student-specific components
│   │   ├── facilitator/  # Facilitator-specific components
│   │   └── admin/        # Admin-specific components
│   ├── context/
│   │   └── AuthContext.tsx    # Authentication context
│   ├── hooks/
│   │   ├── useAuthRedirect.ts # Auth redirect logic
│   │   └── useApi.ts          # API query/mutation hooks
│   ├── pages/
│   │   ├── student/      # Student pages
│   │   ├── facilitator/  # Facilitator pages
│   │   ├── admin/        # Admin pages
│   │   └── *.tsx         # Public pages
│   ├── services/
│   │   └── api.ts        # API service with all endpoints
│   ├── types/
│   │   └── index.ts      # TypeScript interfaces
│   ├── utils/
│   │   ├── cn.ts         # Tailwind class merging
│   │   └── format.ts     # Formatting utilities
│   ├── styles/
│   │   └── index.css     # Global styles + Tailwind
│   ├── App.tsx           # Main app with routing
│   └── main.tsx          # Entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### Build for Production

```bash
npm run build
```

## Authentication

The app supports three login types:

1. **Student** - Login with matric number (format: `NN/NNNAAA/NNN`, e.g., `24/207BUS/973`)
2. **Facilitator** - Login with email
3. **Admin** - Login with email

Role-based routing ensures users can only access pages appropriate for their role.

## API Integration

All API calls are centralized in `src/services/api.ts`. The service:
- Automatically attaches JWT tokens to requests
- Handles 401 unauthorized responses (redirects to login)
- Provides typed methods for all backend endpoints

## Design System

### Colors
- Primary: `#0284c7` (CED Blue)
- Success: `#10b981` (Emerald)
- Warning: `#f59e0b` (Amber)
- Danger: `#f43f5e` (Rose)

### Components
All UI components are built with:
- Consistent styling via Tailwind
- Accessibility support
- Dark mode ready (colors use semantic naming)
- Responsive design

## License

MIT - Centre for Entrepreneurship Development, UniAbuja
