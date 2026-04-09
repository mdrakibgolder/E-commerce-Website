# LoomMarket - Full-Stack E-commerce (Next.js)

Production-style e-commerce project with:
- Next.js 15 (App Router, TypeScript)
- Prisma 6 + PostgreSQL
- Redis (Docker or Upstash)
- Stripe Checkout + webhook
- Product catalog with mood-based discovery
- Shopping cart and checkout flow
- Order history and status management
- Admin dashboard (products + orders)
- JWT authentication with role-based access

## Tech Stack

- Frontend/Backend: Next.js 15, React 19, Route Handlers
- ORM: Prisma 6
- Database: PostgreSQL
- Cache/session cart store: Redis (Docker or Upstash)
- Payments: Stripe
- Auth: JWT cookie auth with role-based admin access
- Styling: Tailwind CSS 4

## 1) Environment Setup

### For Local Development (with Docker)

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. For Docker setup, ensure all environment variables are set:
   - `DATABASE_URL`: PostgreSQL connection string (auto-configured in docker-compose.yml)
   - `REDIS_URL`: Redis connection URL (auto-configured in docker-compose.yml)
   - `STRIPE_SECRET_KEY`: Your Stripe secret key
   - `STRIPE_WEBHOOK_SECRET`: Your Stripe webhook secret
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key
   - `APP_URL`: Application URL (default: http://localhost:3000)
   - `JWT_SECRET`: Secret key for JWT (change in production!)
   - `ADMIN_EMAIL`: Initial admin email (default: admin@example.com)
   - `ADMIN_PASSWORD`: Initial admin password (default: Admin123!)

### For Production (with Upstash Redis)

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update with production values:
   - `DATABASE_URL`: Production PostgreSQL URL
   - `UPSTASH_REDIS_REST_URL`: Your Upstash Redis URL
   - `UPSTASH_REDIS_REST_TOKEN`: Your Upstash Redis token
   - `STRIPE_SECRET_KEY`: Production Stripe key
   - Other environment variables

## 2) Install and Database Setup

### Using Docker (Recommended for Development)

```bash
npm install
npx prisma generate

# Start PostgreSQL and Redis
npm run docker:up

# Run migrations
npx prisma migrate dev --name init

# Seed database with initial data
npm run prisma:seed
```

### Using Local Databases

```bash
npm install
npx prisma generate

# Start PostgreSQL and Redis services manually, then:
npx prisma migrate dev --name init
npm run prisma:seed
```

## 3) Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 4) Docker Commands

```bash
# Start services
npm run docker:up

# View logs
npm run docker:logs

# Stop services
npm run docker:down

# Reset database
npm run docker:reset

# Check running services
npm run docker:ps
```

## 5) Admin Access

- Email: `admin@example.com`
- Password: `Admin123!`
- URL: [http://localhost:3000/admin](http://localhost:3000/admin)

⚠️ Change these credentials in any production deployment!

## 6) API Routes

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all active products
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product (admin)
- `PUT /api/admin/products/[id]` - Update product (admin)
- `DELETE /api/admin/products/[id]` - Delete product (admin)

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Add to cart
- `PUT /api/cart` - Update cart item
- `DELETE /api/cart` - Remove from cart

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/checkout` - Create checkout session
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/[id]` - Update order status (admin)

### Webhooks
- `POST /api/webhooks/stripe` - Handle Stripe events

## 7) Features

### Customer Features
- Browse products with mood-based discovery (Aura Lab)
- Fast drop collections discovery
- Add to cart and checkout
- Order tracking
- Wishlist management
- Search functionality

### Admin Features
- Product management (create, read, update, delete)
- Order management and status tracking
- Dashboard with analytics
- Revenue and customer insights

## 8) Security Notes

- ✓ JWT-based authentication
- ✓ Admin route protection via middleware
- ✓ Password hashing with bcryptjs
- ✓ Secure HTTP-only cookies
- ✓ Environment-based configuration
- ✓ CORS and security headers configured

## 9) Development

### Run Linter
```bash
npm run lint
```

### Build for Production
```bash
npm run build
npm start
```

### Database Migrations
```bash
# Create new migration
npx prisma migrate dev --name migration_name

# Apply pending migrations
npx prisma migrate deploy
```

## 10) Troubleshooting

### Redis Connection Issues
- Ensure Redis is running: `docker ps | grep redis`
- Check Redis health: `npm run docker:ps`

### Database Connection Issues
- Verify PostgreSQL is running: `docker ps | grep postgres`
- Check DATABASE_URL in .env.local

### Stripe Webhook Issues
- Verify webhook secret is correct
- Test webhooks in Stripe dashboard
- Check application logs

## License

MIT
```

App URL:
- `http://localhost:3000`

## 4) Stripe Webhook Setup

Webhook endpoint:
- `POST /api/webhooks/stripe`

For Stripe CLI local testing:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Then copy webhook signing secret into:
- `STRIPE_WEBHOOK_SECRET`

## Feature Map

- Catalog: `/`
- FastDrop Forge: `/` (homepage section)
- Product details: `/products/[slug]`
- Cart: `/cart`
- Checkout success: `/checkout/success`
- Customer orders: `/orders`
- Login: `/login`
- Register: `/register`
- Admin dashboard: `/admin`
- Admin products: `/admin/products`
- Admin orders: `/admin/orders`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/products`
- `GET|POST|PUT /api/cart`
- `POST /api/checkout`
- `GET /api/orders`
- `GET|POST /api/admin/products`
- `GET /api/admin/orders`
- `PATCH /api/admin/orders/[id]`
- `POST /api/webhooks/stripe`

## Notes

- Cart is persisted in Redis using a cart cookie id (`cart_id`).
- Checkout requires a logged-in user.
- Admin pages are role-protected (`ADMIN`).
- Order is created as `PENDING`; Stripe webhook updates status to `PAID`.
