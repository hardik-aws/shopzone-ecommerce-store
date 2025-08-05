# ShopZone E-commerce Store

🛒 A modern, full-stack e-commerce platform built with React, FastAPI microservices, and MySQL.

## 🚀 Features

- **Modern UI/UX** - Clean, responsive design with Tailwind CSS
- **Microservices Architecture** - Scalable backend with separate services
- **Real-time Cart** - Persistent shopping cart with live updates
- **Product Search** - Advanced search and category filtering
- **User Management** - Authentication, profiles, and order history
- **Order Tracking** - Complete order lifecycle management

## Architecture

### Frontend

- **React + TypeScript** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **TanStack Query** for API calls

### Backend Microservices

- **Products Service** (Port 8001) - Product catalog and search
- **Cart Service** (Port 8002) - Shopping cart management
- **Orders Service** (Port 8003) - Order processing and tracking
- **Users Service** (Port 8004) - User authentication and profiles

## Local Development with Tilt

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Kubernetes](https://kubernetes.io/docs/setup/) (Docker Desktop includes K8s)
- [Tilt](https://docs.tilt.dev/install.html)

### Quick Start

1. **Clone and navigate to the project:**

   ```bash
   cd shopzone-ecommerce-store
   ```

2. **Start all services with Tilt:**

   ```bash
   tilt up
   ```

3. **Access the application:**
   - Frontend: <http://localhost:3000>
   - Products API: <http://localhost:8001/docs>
   - Cart API: <http://localhost:8002/docs>
   - Orders API: <http://localhost:8003/docs>
   - Users API: <http://localhost:8004/docs>

4. **View Tilt dashboard:**
   - Open <http://localhost:10350> to monitor all services

### Manual Development

If you prefer to run services individually:

#### Backend Services

```bash
# Products Service
cd backend/products
pip install -r requirements.txt
python main.py

# Cart Service
cd backend/cart
pip install -r requirements.txt
python main.py

# Orders Service
cd backend/orders
pip install -r requirements.txt
python main.py

# Users Service
cd backend/users
pip install -r requirements.txt
python main.py
```

#### Frontend Vite Application

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Products Service (8001)

- `GET /products` - List products with search and category filters
- `GET /products/{id}` - Get product details
- `GET /categories` - List product categories

### Cart Service (8002)

- `GET /cart/{user_id}` - Get user's cart
- `POST /cart/{user_id}/add` - Add item to cart
- `PUT /cart/{user_id}/item/{item_id}` - Update cart item quantity
- `DELETE /cart/{user_id}/item/{item_id}` - Remove item from cart

### Orders Service (8003)

- `GET /orders` - List orders (with user filter)
- `POST /orders` - Create new order
- `GET /orders/{order_id}` - Get order details
- `PUT /orders/{order_id}/status` - Update order status

### Users Service (8004)

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /users/me` - Get current user profile
- `PUT /users/me` - Update user profile

## Project Structure

```bash
shopzone-ecommerce-store/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── types/          # TypeScript types
│   │   └── hooks/          # Custom hooks
│   └── Dockerfile
├── backend/
│   ├── products/           # Products microservice
│   ├── cart/              # Cart microservice
│   ├── orders/            # Orders microservice
│   └── users/             # Users microservice
├── k8s/                   # Kubernetes manifests
├── Tiltfile              # Tilt configuration
└── README.md
```

## Features

- **Product Catalog**: Browse and search products
- **Shopping Cart**: Add/remove items, update quantities
- **User Authentication**: Register, login, profile management
- **Order Management**: Place orders, track status
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Live reload during development

## Development Notes

- All services use CORS middleware for cross-origin requests
- Mock data is used for demonstration purposes
- Authentication uses simple token-based system
- Services communicate via HTTP APIs
- Tilt provides hot reloading for both frontend and backend changes
