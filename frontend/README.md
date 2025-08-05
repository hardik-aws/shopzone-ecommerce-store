# ShopZone Frontend

🛒 Modern React frontend for the ShopZone e-commerce platform.

## Features

- **Modern UI/UX** - Clean, responsive design with Tailwind CSS
- **Product Catalog** - Browse and search products with category filtering
- **Shopping Cart** - Add/remove items with persistent cart state
- **User Authentication** - Login, registration, and profile management
- **Order Management** - Complete checkout flow and order tracking
- **Wishlist** - Save products for later purchase

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful UI components
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching and caching

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend services running (see main README)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development

The frontend runs on `http://localhost:8080` and connects to backend services:

- Products API: `http://localhost:8001`
- Cart API: `http://localhost:8002`
- Orders API: `http://localhost:8003`
- Users API: `http://localhost:8004`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── services/      # API service layer
├── types/         # TypeScript type definitions
└── hooks/         # Custom React hooks
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The frontend communicates with backend microservices through a centralized API service layer (`src/services/api.ts`) that handles:

- Product fetching and search
- Cart management
- Order placement and tracking
- User authentication and profiles