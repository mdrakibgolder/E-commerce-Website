# LoomMarket E-Commerce - Complete Setup Guide

## Quick Start

### 1. Prerequisites
- Node.js 20+ 
- Docker & Docker Compose (for local development)
- Stripe account (for payments)
- Git

### 2. Clone & Install

```bash
git clone <your-repo>
cd "E-commerce Website"
npm install
```

### 3. Environment Setup

#### Option A: Local Development with Docker (Recommended)

```bash
# Copy docker environment file
cp .env.docker .env.local

# Edit .env.local and add your Stripe keys:
# STRIPE_SECRET_KEY=sk_test_...
# STRIPE_WEBHOOK_SECRET=whsec_...
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

#### Option B: Production with Upstash Redis

```bash
# Copy example and update
cp .env.example .env.production

# Add your production values:
# - DATABASE_URL: Your production PostgreSQL
# - UPSTASH_REDIS_REST_URL: Your Upstash Redis URL  
# - UPSTASH_REDIS_REST_TOKEN: Your Upstash token
# - All Stripe keys
# - JWT_SECRET: Strong random value
```

### 4. Database & Services

#### With Docker:
```bash
# Start PostgreSQL and Redis
npm run docker:up

# Initialize database
npx prisma migrate dev --name init

# Seed with sample data
npm run prisma:seed
```

#### Without Docker:
```bash
# Ensure PostgreSQL and Redis are running locally, then:
npx prisma migrate dev --name init
npm run prisma:seed
```

### 5. Run Development Server

```bash
npm run dev
```

Application available at `http://localhost:3000`

### 6. Admin Access

- Email: `admin@example.com`
- Password: `Admin123!`
- URL: `http://localhost:3000/admin`

⚠️ **IMPORTANT**: Change these in production!

---

## Environment Variables Reference

### Core Configuration

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | PostgreSQL connection | `postgresql://user:pass@localhost:5432/db` |
| `REDIS_URL` | Redis for cart (Docker) | `redis://:@redis:6379` |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis (Production) | `https://xxx.upstash.io` |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash auth token | `token_xxx` |

### Stripe Configuration

| Variable | Purpose | Get From |
|----------|---------|----------|
| `STRIPE_SECRET_KEY` | Server-side payments | Stripe Dashboard → API Keys |
| `STRIPE_WEBHOOK_SECRET` | Payment webhooks | Stripe Dashboard → Webhooks |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Client-side payments | Stripe Dashboard → API Keys |

### Security

| Variable | Purpose | Notes |
|----------|---------|-------|
| `JWT_SECRET` | Session token signing | Use 32+ random characters in production |
| `ADMIN_EMAIL` | Initial admin account | Change for production |
| `ADMIN_PASSWORD` | Initial admin password | Change for production |

### App Configuration

| Variable | Purpose | Example |
|----------|---------|---------|
| `APP_URL` | Public application URL | `http://localhost:3000` or production domain |
| `NODE_ENV` | Environment mode | `development` or `production` |

---

## Docker Commands

```bash
# Start all services
npm run docker:up

# View logs
npm run docker:logs

# Stop services
npm run docker:down

# Reset database (DELETES DATA)
npm run docker:reset

# Check running containers
npm run docker:ps
```

---

## Development Workflows

### Database Migrations

```bash
# Create new migration
npx prisma migrate dev --name describe_changes

# Apply pending migrations (production)
npx prisma migrate deploy

# Generate Prisma client
npx prisma generate
```

### Seed Database

```bash
# Run seed script (creates admin + sample products)
npm run prisma:seed

# Or with tsx directly
npx tsx prisma/seed.ts
```

### Linting & Building

```bash
# Check code quality
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

---

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new account
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get active products
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product (admin)

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Add/update item
- `PUT /api/cart` - Update quantity
- `DELETE /api/cart` - Remove item

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/checkout` - Create Stripe session
- `GET /api/admin/orders` - Get all orders (admin)
- `PATCH /api/admin/orders/[id]` - Update order status (admin)

### Webhooks
- `POST /api/webhooks/stripe` - Handle Stripe events

---

## Project Structure

```
src/
├── app/
│   ├── api/              # Route handlers (API endpoints)
│   ├── admin/            # Admin pages (protected)
│   ├── products/         # Product pages
│   ├── cart/            # Cart page
│   ├── checkout/        # Checkout flow
│   ├── orders/          # Order history
│   ├── account/         # User account (protected)
│   └── layout.tsx       # Root layout
│
├── components/          # Reusable React components
│   ├── AddToCartButton.tsx
│   ├── CartClient.tsx
│   ├── AdminProductManager.tsx
│   └── ...
│
├── lib/                 # Utilities & helpers
│   ├── auth.ts          # JWT & session management
│   ├── prisma.ts        # Database client
│   ├── redis.ts         # Redis connection
│   ├── stripe.ts        # Stripe client
│   ├── store.ts         # Cart state
│   ├── currency.ts      # Formatting helpers
│   └── ...
│
└── middleware.ts        # Route protection

prisma/
├── schema.prisma        # Database schema
└── seed.ts             # Database seed script

docker-compose.yml      # Docker services config
Dockerfile              # Container image definition
```

---

## Troubleshooting

### Redis Connection Error
```bash
# Verify Redis is running
npm run docker:ps | grep redis

# Check logs
npm run docker:logs | grep redis

# Restart Redis
npm run docker:reset
```

### Database Connection Error
```bash
# Verify PostgreSQL is running
npm run docker:ps | grep postgres

# Check DATABASE_URL in .env.local
# Format: postgresql://user:password@host:port/database

# Retry connection
npx prisma db push
```

### Stripe Webhook Not Working
1. Verify webhook secret is correct in Stripe Dashboard
2. Ensure `STRIPE_WEBHOOK_SECRET` in .env.local matches
3. Test webhook in Stripe Dashboard
4. Check application logs

### Port Already in Use
```bash
# If port 3000 is in use, kill the process or use different port
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## Deployment Checklist

- [ ] Change admin credentials (`ADMIN_EMAIL`, `ADMIN_PASSWORD`)
- [ ] Set strong `JWT_SECRET`
- [ ] Use production database URL
- [ ] Set up Upstash Redis for caching
- [ ] Configure production Stripe keys
- [ ] Update `APP_URL` to production domain
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Configure webhook endpoints
- [ ] Set up monitoring/logging
- [ ] Run database migrations: `npx prisma migrate deploy`
- [ ] Build & test: `npm build && npm start`

---

## Security Best Practices

✅ JWT tokens secured in HTTP-only cookies
✅ Password hashing with bcryptjs
✅ Admin routes protected by middleware
✅ Stripe webhook signature verification
✅ Environment variables for secrets
✅ CORS configured
✅ Input validation with Zod

❌ Never commit `.env` files
❌ Never share admin credentials
❌ Never expose JWT_SECRET
❌ Always use HTTPS in production

---

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [Redis Documentation](https://redis.io/documentation)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

---

## License

MIT
